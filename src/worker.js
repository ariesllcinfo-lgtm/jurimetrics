const SOURCE = '42851522-3974-8178-8d25-000b5be23a30';
const VERSION = '2025-09-03';
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow'};
const json = (value,status=200)=>Response.json(value,{status,headers});
const val=p=>['title','rich_text'].includes(p?.type)?(p[p.type]||[]).map(x=>x.plain_text||'').join('').trim():p?.type==='select'?p.select?.name||'':'';
const isPublic=p=>!p.archived&&!p.in_trash&&p.properties?.['公開可']?.type==='checkbox'&&p.properties['公開可'].checkbox===true;
async function notion(token,path,body){
 const r=await fetch('https://api.notion.com/v1'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,'Notion-Version':VERSION,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 if(!r.ok)throw Error('Notion HTTP '+r.status);return r.json();
}
async function query(token,slug){
 const rows=[];let cursor;const seen=new Set();
 for(let i=0;i<20;i++){
  const publicFilter={property:'公開可',checkbox:{equals:true}};
  const filter=slug?{and:[publicFilter,{property:'slug',rich_text:{equals:slug}}]}:publicFilter;
  const r=await notion(token,'/data_sources/'+SOURCE+'/query',{page_size:100,filter,...(cursor?{start_cursor:cursor}:{})});
  for(const p of r.results||[]){
   if(!isPublic(p))continue;const q=p.properties;const s=val(q.slug);const title=val(q['タイトル']);
   if(!slugPattern.test(s)||s.length>100||!title||(slug&&slug!==s))continue;
   rows.push({pageId:p.id,slug:s,title,category:val(q['分類']),summary:val(q['公開要旨']),author:val(q['著者']),date:q['公開日']?.date?.start||'',updatedAt:p.last_edited_time||''});
  }
  if(!r.has_more)return rows;
  cursor=r.next_cursor;if(!cursor||seen.has(cursor))throw Error('Pagination');seen.add(cursor);
 }throw Error('Pagination limit');
}
const safeHref=s=>{try{const u=new URL(s);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
const rich=xs=>(xs||[]).map(x=>({text:String(x.plain_text||x.text?.content||x.equation?.expression||''),href:x.type==='text'?safeHref(x.href):'',bold:x.annotations?.bold===true,italic:x.annotations?.italic===true,code:x.annotations?.code===true}));
const allowed=new Set(['paragraph','heading_1','heading_2','heading_3','bulleted_list_item','numbered_list_item','quote','code','divider','callout','table','table_row','equation']);
async function blocks(token,id,depth=0,limits={requests:0,blocks:0}){
 if(depth>4)throw Error('Nesting limit');
 let cursor;const out=[],seen=new Set();
 do{
  if(++limits.requests>40)throw Error('Request limit');
  const q=new URLSearchParams({page_size:'100'});if(cursor)q.set('start_cursor',cursor);
  const r=await notion(token,'/blocks/'+id+'/children?'+q);
  for(const b of r.results||[]){
   if(b.archived||b.in_trash||!allowed.has(b.type))continue;
   if(++limits.blocks>500)throw Error('Block limit');
   const d=b[b.type]||{};const v={type:b.type,richText:rich(d.rich_text)};
   if(b.type==='table_row')v.cells=(d.cells||[]).map(rich);
   if(b.type==='equation')v.expression=String(d.expression||'');
   if(b.has_children)v.children=await blocks(token,b.id,depth+1,limits);
   out.push(v);
  }
  if(!r.has_more)return out;
  cursor=r.next_cursor;if(!cursor||seen.has(cursor))throw Error('Pagination');seen.add(cursor);
 }while(cursor);return out;
}
const omit=({pageId,...meta})=>meta;
export default {async fetch(request,env){
 const u=new URL(request.url);
 if(!u.pathname.startsWith('/api/'))return env.ASSETS.fetch(request);
 if(request.method!=='GET')return json({error:'Method not allowed'},405);
 const m=u.pathname.match(/^\/api\/articles(?:\/([a-z0-9-]{1,100}))?\/?$/);
 if(!m||m[1]&&!slugPattern.test(m[1]))return json({error:'Not found'},404);
 if(!env.NOTION_TOKEN)return json({error:'Notion CMS not configured'},503);
 try{
  const rows=await query(env.NOTION_TOKEN,m[1]);
  if(!m[1]){
   const counts=new Map();for(const r of rows)counts.set(r.slug,(counts.get(r.slug)||0)+1);
   return json({articles:rows.filter(r=>counts.get(r.slug)===1).map(omit).sort((a,b)=>(b.date||b.updatedAt).localeCompare(a.date||a.updatedAt)),source:'notion'});
  }
  if(rows.length!==1)return json({error:'Not found'},404);
  const row=rows[0];const content=await blocks(env.NOTION_TOKEN,row.pageId);
  const page=await notion(env.NOTION_TOKEN,'/pages/'+row.pageId);
  if(!isPublic(page)||val(page.properties.slug)!==row.slug||page.last_edited_time!==row.updatedAt)return json({error:'Not found or changed'},404);
  return json({article:omit(row),blocks:content,source:'notion'});
 }catch(e){console.error('Notion CMS unavailable');return json({error:'Notion CMS unavailable'},502);}
}};

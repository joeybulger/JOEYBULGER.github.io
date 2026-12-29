(() => {
 const list=document.getElementById('book-list'),empty=document.getElementById('book-empty');
 const books=Array.isArray(window.BULGER_BOOKS)?window.BULGER_BOOKS:[];
 for(const b of books){
  if(!b||typeof b.title!=='string'||typeof b.author!=='string')continue;
  const article=document.createElement('article');
  const h=document.createElement('h2');h.textContent=b.title;
  const author=document.createElement('p');author.className='book-author';author.textContent=b.author;
  article.append(h,author);
  if(typeof b.commentary==='string'&&b.commentary.trim()){const p=document.createElement('p');p.textContent=b.commentary;article.append(p);}
  if(typeof b.publicLink==='string')try{const url=new URL(b.publicLink,location.href);if(url.protocol==='https:'||url.origin===location.origin){const a=document.createElement('a');a.className='textlink';a.href=url.href;a.textContent='READ / VIEW ↗';article.append(a);}}catch{}
  list.append(article);
 }
 empty.hidden=list.childElementCount>0;
})();

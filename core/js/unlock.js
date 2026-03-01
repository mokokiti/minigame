document.addEventListener("DOMContentLoaded",()=>{
  const cards=document.querySelectorAll("[data-game]");
  cards.forEach(card=>{
    const num=parseInt(card.dataset.game.replace("game",""));
    if(!isUnlocked(num)){
      card.classList.add("locked");
    }
  });
});
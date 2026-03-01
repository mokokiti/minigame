const LANG={
  ja:{
    title:"CORE",
    subtitle:"能力を同期せよ"
  },
  en:{
    title:"CORE",
    subtitle:"Synchronize your abilities"
  }
};

function t(key){
  const lang=localStorage.getItem("lang")||"ja";
  return LANG[lang][key]||key;
}
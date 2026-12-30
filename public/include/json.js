// JSON replies are data. Never execute them as script.
Object.defineProperty(String.prototype,'parseJSON',{
  configurable:true,enumerable:false,value:function(){return JSON.parse(String(this))}
})

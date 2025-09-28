// Point vegaEmbed to your Vega-Lite JSON spec
var spec = "austlang_map.json";
vegaEmbed('#map', spec, {actions: false}).catch(console.error);

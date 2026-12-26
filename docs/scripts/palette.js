// Semantic color families. Existing content and progress are never keyed by color.
const AtlasPalette = (() => {
  const groups = {
    module:['teal','amber','plum','blue','iris','copper','indigo','forest','rose'],
    debutant:['blue','teal','blue','amber','iris','plum','teal','blue','indigo'],
    expert:['indigo','indigo','indigo','indigo','rose','amber','amber','rose'],
    project:['blue','teal','amber'],
    labos:['teal','amber','blue','indigo','plum','copper'],
    schemas:['teal','amber','plum','blue','iris','copper','indigo','forest','rose'],
    terrain:['teal','amber','plum','blue','iris','copper','indigo','forest','rose'],
  };
  const operation = {aegis:'forest',hermes:'plum',themis:'amber',prometheus:'indigo',apollo:'copper',argos:'rose'};
  const tools = {litellm:'plum',langgraph:'plum',langchain:'plum',mcp:'plum',qdrant:'teal',neo4j:'teal',ragas:'amber',mlflow:'amber',huggingface:'iris',pytorch:'iris',tensorflow:'iris',nvidia:'indigo',vllm:'indigo',triton:'indigo',otel:'rose',opentelemetry:'rose',prometheus:'rose',grafana:'rose',aws:'copper',azure:'blue',gcp:'teal'};
  const lookup = (table,key,fallback) => Object.hasOwn(table,key) ? table[key] : fallback;
  const map = route => {
    const [p,n]=String(route||'').replace(/^#/,'').split('/');
    if(Object.hasOwn(groups,p))return (n!==undefined&&/^\d+$/.test(n)?groups[p][Number(n)]:undefined)||lookup({debutant:'blue',expert:'indigo',labos:'teal',schemas:'iris',terrain:'rose'},p,'bronze');
    if(p==='ateliers'&&n&&/^(module|debutant|expert|project|cloud)-[\w]+$/.test(n))return map(n.replace('-','/'));
    if(p==='operations'||p==='forge')return Object.hasOwn(operation,n)?operation[n]:'bronze';
    if(p==='cloud')return lookup({aws:'copper',azure:'blue',gcp:'teal'},n,'blue');
    if(p==='tools')return Object.hasOwn(tools,n)?tools[n]:'iris';
    if(p==='studio'){
      const r=n?.match(/^(?:python-atelier-|python-)(module|debutant|expert|project|cloud)-([\w]+)$/);
      if(r)return map(r[1]+'/'+r[2]);
      return n?.startsWith('sql')?'plum':n?.startsWith('js')?'amber':'blue';
    }
    return lookup({python:'blue',entretiens:'amber',lexique:'teal',films:'iris',systems:'plum',carte:'teal',paths:'blue',modeles:'iris',compare:'teal',animations:'iris',modules:'bronze',welcome:'bronze',ressources:'bronze'},p,'bronze');
  };
  function apply(main,route){
    main.dataset.domain=map(route);
    main.querySelectorAll('.tile,.acTile,.fwCard,.fwFeatureCard,.opsCard,.toolCard,.filmCard,.pathStep,.cloudCard,.guide').forEach(node=>{
      const link=node.matches('a[href^="#"]')?node:node.querySelector('a[href^="#"]');
      if(link)node.dataset.domain=map(link.getAttribute('href'));
    });
  }
  return {map,apply};
})();

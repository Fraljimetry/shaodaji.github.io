import {clone} from './project_snapshot.mjs?cut=round48182592770965313038240614751';
// Capture only selected roots and their transitive defining dependencies.
// The caller supplies the validated dimension-specific graph and error policy.
export function captureDependencySnapshot(graph,ids,errors){
 const roots=[...new Set(ids)].filter(id=>graph.byId.has(id));
 if(!roots.length)return null;
 const objects=graph.dependencyOrder(roots,errors).map(id=>clone(graph.byId.get(id)));
 return {version:1,roots,objects};
}

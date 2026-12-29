// GLSL helper functions; integrate into a compatible water material.
// Inputs are tangent-space normals; normal textures must be linear data.
vec3 rippleNormal(sampler2D normalMap, vec2 uv, float seconds) {
  vec3 a = texture2D(normalMap, uv + vec2(.03,.01)*seconds).xyz*2.0-1.0;
  vec3 b = texture2D(normalMap, uv*1.7 + vec2(-.02,.025)*seconds).xyz*2.0-1.0;
  vec3 n = vec3(a.xy+b.xy, max(.001,a.z+b.z));
  return normalize(n);
}
float waterFresnel(vec3 normal, vec3 viewDir) {
  float c=clamp(dot(normalize(normal),normalize(viewDir)),0.0,1.0);
  return .02+.98*pow(1.0-c,5.0);
}

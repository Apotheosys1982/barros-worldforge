import {createAtmosphere,addHorizon,disposeTree} from './src/index.js'
import * as T from 'three'
import assert from 'node:assert/strict'
for(const seed of [1,23]){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera();cam.position.set(seed,2,3)
 const env=createAtmosphere(scene,{enabled:true,fog:'#b2ccdd',visibility:[2,60],zenith:'#4477dd',horizon:'#eeeefa',cloudCoverage:.34,cloudMotion:.5},seed)
 env.tick(10,cam);assert.ok(env.root.children[0].position.equals(cam.position))
 addHorizon(env.root,[0x778899,0x445566],seed,100)
 assert.equal(disposeTree(env.root).geometries,3)
}

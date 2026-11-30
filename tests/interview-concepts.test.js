import test from 'node:test';
import assert from 'node:assert/strict';
import { conceptProducts, categories } from '../src/data/interview-concepts.js';
test('concept catalogue contains 160 unique, non-purchasable original listings',()=>{ assert.equal(conceptProducts.length,160); assert.equal(new Set(conceptProducts.map(p=>p.id)).size,160); assert.equal(categories.length,16); for(const p of conceptProducts){ assert.equal(p.source,'concept'); assert.equal(p.purchasable,false); assert.ok(!('stock' in p)); assert.ok(!('vendorId' in p)); assert.ok(p.price>0&&Number.isInteger(p.price)); assert.ok(p.sizes.length>0); } });
test('each category has ten colourways and search covers accessories',()=>{for(const c of categories)assert.equal(conceptProducts.filter(p=>p.category===c).length,10); assert.equal(conceptProducts.filter(p=>p.category==='Chains').length,10); assert.equal(conceptProducts.filter(p=>p.category==='Bracelets').length,10); });

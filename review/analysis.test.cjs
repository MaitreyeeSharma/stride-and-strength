const assert=require('node:assert/strict')
const analyze=require('./analysis.js')
const sample=[
  {
    "week": 1,
    "planned": 6,
    "completed": 5,
    "minutes": 180
  },
  {
    "week": 2,
    "planned": 6,
    "completed": 6,
    "minutes": 215
  },
  {
    "week": 3,
    "planned": 6,
    "completed": 4,
    "minutes": 160
  }
]
assert.ok(analyze(sample).flat().includes(-55))
assert.throws(()=>analyze([]))
assert.throws(()=>analyze([{}]))
assert.throws(()=>analyze(Array(501).fill(sample[0])))
assert.equal(analyze([sample[0],sample[2]])[1][4],'—')

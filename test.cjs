const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync('index.html','utf8')
const {validate,csvCell,nextId}=require('node:vm').runInNewContext(html.split('<script id="rules">')[1].split('</script>')[0]+';({validate,csvCell,nextId})')
const room={type:'Bookings',id:1,name:'Oak',owner:'A',date:'2026-01-01',start:'10:00',end:'11:00'}
const check=(change)=>validate({...room,id:2,...change},[room])
assert.match(check({name:' oak '}),/already booked/)
assert.match(check({start:'10:45',end:'11:30'}),/already booked/)
assert.match(check({end:'09:00'}),/after/)
for(const change of [{id:1},{status:'Cancelled'},{date:'2026-01-02'},{start:'11:00',end:'12:00'},{name:'Elm'}])assert.equal(check(change),'')
const asset={...room,type:'Assets',code:'AV-1'}
assert.match(validate({...asset,id:2,code:' av-1 '},[asset]),/already registered/)
assert.equal(validate(asset,[asset]),'')
assert.equal(csvCell('=123'),'"\'=123"')
assert.equal(csvCell('a"b'),'"a""b"')

// Clock repeats must not let a new record replace another register's entry.
const timestamp=1800000000000
const records=[{type:'Tasks',id:timestamp},{type:'Assets',id:timestamp+1}]
assert.equal(nextId([],timestamp),timestamp)
assert.equal(nextId(records,timestamp),timestamp+2)

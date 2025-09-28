// CTA: scroll to main converter (later). For now, focus on mini-converter actions.
document.getElementById('cta-open').addEventListener('click', function(){
	// future: open full converter. For now, scroll to hero demo
	document.getElementById('mini-converter').scrollIntoView({behavior:'smooth'});
});

function toCelsius(value, from){
	switch(from){
		case 'C': return value
		case 'F': return (value - 32) * 5/9
		case 'K': return value - 273.15
	}
}

function fromCelsius(c, to){
	switch(to){
		case 'C': return c
		case 'F': return c * 9/5 + 32
		case 'K': return c + 273.15
	}
}

const hv = document.getElementById('hc-value')
const hf = document.getElementById('hc-from')
const ht = document.getElementById('hc-to')
const hcBtn = document.getElementById('hc-convert')
const hRes = document.getElementById('hc-result')

// handle mini converter submit (Enter or click)
document.getElementById('mini-form').addEventListener('submit', function(e){
	e.preventDefault()
	const raw = hv.value
	if (raw === ''){ hRes.textContent = 'Enter a value.'; return }
	const v = Number(raw)
	if (isNaN(v)){ hRes.textContent = 'Not a number.'; return }
	const c = toCelsius(v, hf.value)
	const out = fromCelsius(c, ht.value)
	const rounded = Math.round(out * 100) / 100
	const symbol = (u) => u === 'C' ? '°C' : u === 'F' ? '°F' : 'K'
	hRes.textContent = `${v} ${symbol(hf.value)} = ${rounded} ${symbol(ht.value)}`
})

// Full converter behaviour
const valEl = document.getElementById('value')
const fromEl = document.getElementById('from')
const toEl = document.getElementById('to')
const convertBtn = document.getElementById('convert-btn')
const swapBtn = document.getElementById('swap-btn')
const clearBtn = document.getElementById('clear-btn')
const resultEl = document.getElementById('result')
const historyList = document.getElementById('history-list')
const clearHistoryBtn = document.getElementById('clear-history')

const HISTORY_KEY = 'thermo-history-v1'

function showResult(text){ resultEl.textContent = text }

function saveHistory(entry){
	const arr = loadHistory()
	arr.unshift(entry)
	while(arr.length > 20) arr.pop()
	localStorage.setItem(HISTORY_KEY, JSON.stringify(arr))
	renderHistory()
}

function loadHistory(){
	try{ return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [] }catch(e){return []}
}

function renderHistory(){
	const items = loadHistory()
	historyList.innerHTML = ''
	if(items.length === 0){ historyList.innerHTML = '<li>No history yet</li>'; return }
	for(const it of items){
		const li = document.createElement('li')
		li.textContent = `${it.input} ${it.from} → ${it.output} ${it.to} (${it.time})`
		historyList.appendChild(li)
	}
}

function runConvert(){
	const raw = valEl.value.trim()
	if(raw === ''){ showResult('Please enter a value'); return }
	const v = Number(raw)
	if(isNaN(v)){ showResult('Invalid number'); return }
	const c = toCelsius(v, fromEl.value)
	const out = fromCelsius(c, toEl.value)
	const rounded = Math.round(out * 100) / 100
	const symbol = (u) => u === 'C' ? '°C' : u === 'F' ? '°F' : 'K'
	const text = `${v} ${symbol(fromEl.value)} = ${rounded} ${symbol(toEl.value)}`
	showResult(text)
	saveHistory({input:v,from:fromEl.value,output:rounded,to:toEl.value,time:new Date().toLocaleString()})
}

// full form submit (Enter) and click
document.getElementById('full-form').addEventListener('submit', function(e){ e.preventDefault(); runConvert() })
convertBtn.addEventListener('click', runConvert)
swapBtn.addEventListener('click', function(){
	const a = fromEl.value; fromEl.value = toEl.value; toEl.value = a; runConvert()
})
clearBtn.addEventListener('click', function(){ valEl.value=''; showResult('Result will appear here') })
clearHistoryBtn.addEventListener('click', function(){ localStorage.removeItem(HISTORY_KEY); renderHistory() })

// initialize
renderHistory()

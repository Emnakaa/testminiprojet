function startOfWeek(d) {
	const date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
	const day = (date.getDay() + 6) % 7; // Monday=0
	date.setDate(date.getDate() - day);
	return date;
}

function fmtDate(d) {
	const pad = (n) => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
}

async function loadWeek(baseDate = new Date()) {
	const s = startOfWeek(baseDate);
	const e = new Date(s);
	e.setDate(s.getDate() + 6);
	const events = await API.listPlanning(2, fmtDate(s), fmtDate(e));
	renderCalendar(s, events);
}

function renderCalendar(weekStart, events) {
	const container = document.getElementById('calendar');
	if (!container) return;
	console.log('[calendar] renderCalendar start', { weekStart, eventsCount: Array.isArray(events)?events.length:0 });
	container.innerHTML = '';

	const hours = Array.from({ length: 14 }, (_, i) => i + 7); // 7:00-20:59
	const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

	const header = document.createElement('div');
	header.className = 'cal-header';
	header.style.display = 'grid';
	header.style.gridTemplateColumns = '60px repeat(7, 1fr)';
	header.style.gap = '0';
	header.innerHTML = `<div style="border-right:1px solid rgba(255,255,255,.06)"></div>${days.map((d,i)=>{
		const date = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i);
		const day = date.getDate();
		const month = date.getMonth() + 1;
		return `<div class=\"cal-col\" style=\"text-align:center;padding:8px;border-right:1px solid rgba(255,255,255,.06)\"><strong>${d} ${day}</strong><br><span style=\"font-size:10px;color:var(--muted)\">${month}/${day}</span></div>`;
	}).join('')}`;
	container.appendChild(header);
	console.log('[calendar] header rendered');

	const gridContainer = document.createElement('div');
	gridContainer.style.position = 'relative';
	gridContainer.style.marginTop = '8px';

	const grid = document.createElement('div');
	grid.className = 'cal-grid';
	grid.style.display = 'grid';
	grid.style.gridTemplateColumns = '60px repeat(7, 1fr)';
	grid.style.gridAutoRows = '50px';
	grid.style.gap = '0';

	hours.forEach(h => {
		const label = document.createElement('div');
		label.className = 'cal-hour';
		label.textContent = (h + '').padStart(2, '0') + ':00';
		label.style.borderRight = '1px solid rgba(255,255,255,.06)';
		label.style.borderBottom = '1px solid rgba(255,255,255,.04)';
		label.style.padding = '8px';
		label.style.textAlign = 'right';
		label.style.fontSize = '11px';
		label.style.color = 'var(--muted)';
		grid.appendChild(label);
		for (let d = 0; d < 7; d++) {
			const cell = document.createElement('div');
			cell.className = 'cal-cell';
			cell.style.borderRight = '1px solid rgba(255,255,255,.06)';
			cell.style.borderBottom = '1px solid rgba(255,255,255,.04)';
			cell.style.background = 'rgba(255,255,255,.01)';
			grid.appendChild(cell);
		}
	});
	gridContainer.appendChild(grid);
	console.log('[calendar] grid rendered');

	// Helpers inside renderer
	const parseDateTime = (str) => {
		// Accept both HH:mm and HH:mm:ss, parse as local time
		const parts = str.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/);
		if (!parts) return new Date(str);
		const sec = parts[6] ? +parts[6] : 0;
		return new Date(+parts[1], +parts[2] - 1, +parts[3], +parts[4], +parts[5], sec);
	};

	const dayIndex = (eventDate) => {
		const evDate = new Date(eventDate.getFullYear(), eventDate.getMonth(), eventDate.getDate());
		const wsDate = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate());
		return Math.round((evDate - wsDate) / (1000 * 60 * 60 * 24));
	};

	events.forEach(ev => {
		if (!ev.start || !ev.end) return;
		const sdt = parseDateTime(ev.start);
		const edt = parseDateTime(ev.end);
		const d = dayIndex(sdt);
		if (d < 0 || d > 6) return; // Only render this week

		const startHour = sdt.getHours() + sdt.getMinutes() / 60;
		const endHour = edt.getHours() + edt.getMinutes() / 60;
		if (startHour < 7 || startHour > 21) return; // Out of visible range

		const top = (startHour - 7) * 50; // 50px per hour
		const height = Math.max(25, (endHour - startHour) * 50);
		let containerWidth = container.getBoundingClientRect().width;
		if (!containerWidth) {
			const parent = container.parentElement || container;
			containerWidth = parent.getBoundingClientRect().width || 800;
		}
		const dayArea = Math.max(0, containerWidth - 60);
		const dayWidth = dayArea / 7;
		const leftOffset = 60 + (d * dayWidth);

		const colors = {
			'URGENTE': { bg: 'rgba(239,68,68,.15)', border: 'rgba(239,68,68,.5)', left: '#ef4444' },
			'HAUTE': { bg: 'rgba(249,115,22,.15)', border: 'rgba(249,115,22,.5)', left: '#f97316' },
			'NORMALE': { bg: 'rgba(108,197,255,.15)', border: 'rgba(108,197,255,.4)', left: '#6cc5ff' },
			'BASSE': { bg: 'rgba(148,163,184,.15)', border: 'rgba(148,163,184,.4)', left: '#94a3b8' }
		};
		const color = colors[ev.priority] || colors['NORMALE'];

		const overlay = document.createElement('div');
		overlay.className = 'cal-event';
		overlay.style.position = 'absolute';
		overlay.style.left = `${leftOffset + 2}px`;
		overlay.style.width = `${dayWidth - 4}px`;
		overlay.style.top = `${top}px`;
		overlay.style.height = `${height}px`;
		overlay.style.background = color.bg;
		overlay.style.border = `1px solid ${color.border}`;
		overlay.style.borderLeft = `3px solid ${color.left}`;
		overlay.style.padding = '6px';
		overlay.style.boxSizing = 'border-box';
		overlay.style.fontSize = '12px';
		overlay.style.fontWeight = '600';
		overlay.style.color = 'var(--text)';
		overlay.style.overflow = 'hidden';
		overlay.style.cursor = 'pointer';
		overlay.style.borderRadius = '4px';
		overlay.style.transition = 'all .2s ease';
		overlay.style.whiteSpace = 'nowrap';
		overlay.style.textOverflow = 'ellipsis';
		overlay.title = `${ev.title}\n${sdt.toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'})} - ${edt.toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'})}\nPriorité: ${ev.priority}`;
		overlay.textContent = ev.title || 'Sans titre';

		const hoverBg = color.bg.replace('.15', '.25');
		const originalBg = color.bg;
		overlay.addEventListener('mouseenter', () => {
			overlay.style.background = hoverBg;
			overlay.style.zIndex = '10';
			overlay.style.transform = 'scale(1.02)';
			overlay.style.boxShadow = '0 4px 12px rgba(0,0,0,.3)';
		});
		overlay.addEventListener('mouseleave', () => {
			overlay.style.background = originalBg;
			overlay.style.zIndex = '1';
			overlay.style.transform = 'scale(1)';
			overlay.style.boxShadow = 'none';
		});

		gridContainer.appendChild(overlay);
	});

	container.appendChild(gridContainer);
	console.log('[calendar] events rendered');

	if (events.length === 0) {
		const msg = document.createElement('div');
		msg.style.textAlign = 'center';
		msg.style.padding = '40px';
		msg.style.color = 'var(--muted)';
		msg.style.fontSize = '14px';
		msg.textContent = 'Aucune activité pour cette semaine. Ajoutez-en depuis la page Activités.';
		container.appendChild(msg);
	}
}

function initCalendar() {
	const prev = document.getElementById('prev');
	const next = document.getElementById('next');
	const today = document.getElementById('today');
	let base = new Date();
	const go = () => loadWeek(base);
	if (prev) prev.addEventListener('click', () => { base.setDate(base.getDate() - 7); go(); });
	if (next) next.addEventListener('click', () => { base.setDate(base.getDate() + 7); go(); });
	if (today) today.addEventListener('click', () => { base = new Date(); go(); });
	go();
	console.log('calendrier.js initialized');
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initCalendar);
} else {
	initCalendar();
}

function startOfWeek(d) {
	const date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
	const day = (date.getDay() + 6) % 7; // Monday=0
	date.setDate(date.getDate() - day);
	return date;
}

function fmtDate(d) {
	const pad = (n) => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
}

async function loadWeek(baseDate = new Date()) {
	const s = startOfWeek(baseDate);
	const e = new Date(s);
	e.setDate(s.getDate() + 6);
	const events = await API.listPlanning(2, fmtDate(s), fmtDate(e));
	renderCalendar(s, events);
}

function renderCalendar(weekStart, events) {
	const container = document.getElementById('calendar');
	if (!container) return;
	console.log('[calendar] renderCalendar start', { weekStart, eventsCount: Array.isArray(events)?events.length:0 });
	container.innerHTML = '';

	const hours = Array.from({ length: 14 }, (_, i) => i + 7); // 7:00-20:59
	const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

	const header = document.createElement('div');
	header.className = 'cal-header';
	header.style.display = 'grid';
	header.style.gridTemplateColumns = '60px repeat(7, 1fr)';
	header.style.gap = '0';
	header.innerHTML = `<div style="border-right:1px solid rgba(255,255,255,.06)"></div>${days.map((d,i)=>{
		const date = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i);
		const day = date.getDate();
		const month = date.getMonth() + 1;
		return `<div class="cal-col" style="text-align:center;padding:8px;border-right:1px solid rgba(255,255,255,.06)"><strong>${d} ${day}</strong><br><span style="font-size:10px;color:var(--muted)">${month}/${day}</span></div>`;
	}).join('')}`;
	container.appendChild(header);
	console.log('[calendar] header rendered');

	const gridContainer = document.createElement('div');
	gridContainer.style.position = 'relative';
	gridContainer.style.marginTop = '8px';

	const grid = document.createElement('div');
	grid.className = 'cal-grid';
	grid.style.display = 'grid';
	grid.style.gridTemplateColumns = '60px repeat(7, 1fr)';
	grid.style.gridAutoRows = '50px';
	grid.style.gap = '0';

	hours.forEach(h => {
		const label = document.createElement('div');
		label.className = 'cal-hour';
		label.textContent = (h + '').padStart(2, '0') + ':00';
		label.style.borderRight = '1px solid rgba(255,255,255,.06)';
		label.style.borderBottom = '1px solid rgba(255,255,255,.04)';
		label.style.padding = '8px';
		label.style.textAlign = 'right';
		label.style.fontSize = '11px';
		label.style.color = 'var(--muted)';
		grid.appendChild(label);
		for (let d = 0; d < 7; d++) {
			const cell = document.createElement('div');
			cell.className = 'cal-cell';
			cell.style.borderRight = '1px solid rgba(255,255,255,.06)';
			cell.style.borderBottom = '1px solid rgba(255,255,255,.04)';
			cell.style.background = 'rgba(255,255,255,.01)';
			grid.appendChild(cell);
		}
	});
	gridContainer.appendChild(grid);
	console.log('[calendar] grid rendered');

	// Helpers inside renderer
	const parseDateTime = (str) => {
		// Accept both HH:mm and HH:mm:ss, parse as local time
		const parts = str.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/);
		if (!parts) return new Date(str);
		const sec = parts[6] ? +parts[6] : 0;
		return new Date(+parts[1], +parts[2] - 1, +parts[3], +parts[4], +parts[5], sec);
	};

	const dayIndex = (eventDate) => {
		const evDate = new Date(eventDate.getFullYear(), eventDate.getMonth(), eventDate.getDate());
		const wsDate = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate());
		return Math.round((evDate - wsDate) / (1000 * 60 * 60 * 24));
	};

	events.forEach(ev => {
		if (!ev.start || !ev.end) return;
		const sdt = parseDateTime(ev.start);
		const edt = parseDateTime(ev.end);
		const d = dayIndex(sdt);
		if (d < 0 || d > 6) return; // Only render this week

		const startHour = sdt.getHours() + sdt.getMinutes() / 60;
		const endHour = edt.getHours() + edt.getMinutes() / 60;
		if (startHour < 7 || startHour > 21) return; // Out of visible range

		const top = (startHour - 7) * 50; // 50px per hour
		const height = Math.max(25, (endHour - startHour) * 50);
		let containerWidth = container.getBoundingClientRect().width;
		if (!containerWidth) {
			const parent = container.parentElement || container;
			containerWidth = parent.getBoundingClientRect().width || 800;
		}
		const dayArea = Math.max(0, containerWidth - 60);
		const dayWidth = dayArea / 7;
		const leftOffset = 60 + (d * dayWidth);

		const colors = {
			'URGENTE': { bg: 'rgba(239,68,68,.15)', border: 'rgba(239,68,68,.5)', left: '#ef4444' },
			'HAUTE': { bg: 'rgba(249,115,22,.15)', border: 'rgba(249,115,22,.5)', left: '#f97316' },
			'NORMALE': { bg: 'rgba(108,197,255,.15)', border: 'rgba(108,197,255,.4)', left: '#6cc5ff' },
			'BASSE': { bg: 'rgba(148,163,184,.15)', border: 'rgba(148,163,184,.4)', left: '#94a3b8' }
		};
		const color = colors[ev.priority] || colors['NORMALE'];

		const overlay = document.createElement('div');
		overlay.className = 'cal-event';
		overlay.style.position = 'absolute';
		overlay.style.left = `${leftOffset + 2}px`;
		overlay.style.width = `${dayWidth - 4}px`;
		overlay.style.top = `${top}px`;
		overlay.style.height = `${height}px`;
		overlay.style.background = color.bg;
		overlay.style.border = `1px solid ${color.border}`;
		overlay.style.borderLeft = `3px solid ${color.left}`;
		overlay.style.padding = '6px';
		overlay.style.boxSizing = 'border-box';
		overlay.style.fontSize = '12px';
		overlay.style.fontWeight = '600';
		overlay.style.color = 'var(--text)';
		overlay.style.overflow = 'hidden';
		overlay.style.cursor = 'pointer';
		overlay.style.borderRadius = '4px';
		overlay.style.transition = 'all .2s ease';
		overlay.style.whiteSpace = 'nowrap';
		overlay.style.textOverflow = 'ellipsis';
		overlay.title = `${ev.title}\n${sdt.toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'})} - ${edt.toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'})}\nPriorité: ${ev.priority}`;
		overlay.textContent = ev.title || 'Sans titre';

		const hoverBg = color.bg.replace('.15', '.25');
		const originalBg = color.bg;
		overlay.addEventListener('mouseenter', () => {
			overlay.style.background = hoverBg;
			overlay.style.zIndex = '10';
			overlay.style.transform = 'scale(1.02)';
			overlay.style.boxShadow = '0 4px 12px rgba(0,0,0,.3)';
		});
		overlay.addEventListener('mouseleave', () => {
			overlay.style.background = originalBg;
			overlay.style.zIndex = '1';
			overlay.style.transform = 'scale(1)';
			overlay.style.boxShadow = 'none';
		});

		gridContainer.appendChild(overlay);
	});

	container.appendChild(gridContainer);
	console.log('[calendar] events rendered');

	if (events.length === 0) {
		const msg = document.createElement('div');
		msg.style.textAlign = 'center';
		msg.style.padding = '40px';
		msg.style.color = 'var(--muted)';
		msg.style.fontSize = '14px';
		msg.textContent = 'Aucune activité pour cette semaine. Ajoutez-en depuis la page Activités.';
		container.appendChild(msg);
	}
}

function initCalendar() {
	const prev = document.getElementById('prev');
	const next = document.getElementById('next');
	const today = document.getElementById('today');
	let base = new Date();
	const go = () => loadWeek(base);
	if (prev) prev.addEventListener('click', () => { base.setDate(base.getDate() - 7); go(); });
	if (next) next.addEventListener('click', () => { base.setDate(base.getDate() + 7); go(); });
	if (today) today.addEventListener('click', () => { base = new Date(); go(); });
	go();
	console.log('calendrier.js initialized');
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initCalendar);
} else {
	initCalendar();
}
function startOfWeek(d) {
	const date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
	const day = (date.getDay() + 6) % 7; // Monday=0
	date.setDate(date.getDate() - day);
	return date;
}
function startOfWeek(d) {
	const date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
	const day = (date.getDay() + 6) % 7; // Monday=0
	date.setDate(date.getDate() - day);
	return date;
}

function fmtDate(d) {
	const pad = (n) => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
}

async function loadWeek(baseDate = new Date()) {
	const s = startOfWeek(baseDate);
	const e = new Date(s); e.setDate(s.getDate()+6);
	const events = await API.listPlanning(2, fmtDate(s), fmtDate(e));
	renderCalendar(s, events);
}
	const events = await API.listPlanning(2, fmtDate(s), fmtDate(e));
	renderCalendar(s, events);
}

function renderCalendar(weekStart, events) {
	const container = document.getElementById('calendar');
	if (!container) return;
	container.innerHTML = '';

	const hours = Array.from({length: 14}, (_,i)=> i+7); // 7:00-20:59
	const days = ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];

	const header = document.createElement('div');
	header.className = 'cal-header';
	header.style.display = 'grid';
	header.style.gridTemplateColumns = '60px repeat(7, 1fr)';
	header.style.gap = '0';
	header.innerHTML = `<div style="border-right:1px solid rgba(255,255,255,.06)"></div>${days.map((d,i)=>{
		const date = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i);
		const day = date.getDate();
		const month = date.getMonth() + 1;
		return `<div class="cal-col" style="text-align:center;padding:8px;border-right:1px solid rgba(255,255,255,.06)"><strong>${d} ${day}</strong><br><span style="font-size:10px;color:var(--muted)">${month}/${day}</span></div>`;
	}).join('')}`;
	header.innerHTML = `<div style="border-right:1px solid rgba(255,255,255,.06)"></div>${days.map((d,i)=>{
		const date = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i);
		const day = date.getDate();
		const month = date.getMonth() + 1;
		return `<div class="cal-col" style="text-align:center;padding:8px;border-right:1px solid rgba(255,255,255,.06)"><strong>${d} ${day}</strong><br><span style="font-size:10px;color:var(--muted)">${month}/${day}</span></div>`;
	}).join('')}`;
	container.appendChild(header);
	container.appendChild(header);

	const gridContainer = document.createElement('div');
	gridContainer.style.position = 'relative';
	gridContainer.style.marginTop = '8px';

	const grid = document.createElement('div');
	grid.className = 'cal-grid';
	grid.style.display = 'grid';
	grid.style.gridTemplateColumns = '60px repeat(7, 1fr)';
	grid.style.gridAutoRows = '50px';
	grid.style.gap = '0';

	hours.forEach(h => {
		const label = document.createElement('div');
		label.className = 'cal-hour';
		label.textContent = (h+'').padStart(2,'0')+':00';
		label.style.borderRight = '1px solid rgba(255,255,255,.06)';
		label.style.borderBottom = '1px solid rgba(255,255,255,.04)';
		label.style.padding = '8px';
		label.style.textAlign = 'right';
		label.style.fontSize = '11px';
		label.style.color = 'var(--muted)';
		grid.appendChild(label);
		for (let d=0; d<7; d++) {
			const cell = document.createElement('div');
			cell.className = 'cal-cell';
			cell.style.borderRight = '1px solid rgba(255,255,255,.06)';
			cell.style.borderBottom = '1px solid rgba(255,255,255,.04)';
			cell.style.background = 'rgba(255,255,255,.01)';
			grid.appendChild(cell);
		}
	});
	gridContainer.appendChild(grid);

	// Render events as absolute positioned overlays
	const parseDateTime = (str) => {
		// Parse as local time: "2025-11-19T14:00:00" -> local date
		const parts = str.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);
		if (!parts) return new Date(str);
		return new Date(+parts[1], +parts[2]-1, +parts[3], +parts[4], +parts[5], +parts[6]);
	};
	const parseDateTime = (str) => {
		// Accept both HH:mm and HH:mm:ss, parse as local time
		const parts = str.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/);
		if (!parts) return new Date(str);
		const sec = parts[6] ? +parts[6] : 0;
		return new Date(+parts[1], +parts[2]-1, +parts[3], +parts[4], +parts[5], sec);
	};
	
	const dayIndex = (eventDate)=>{
		// Calculate days difference between event date and week start
		const evDate = new Date(eventDate.getFullYear(), eventDate.getMonth(), eventDate.getDate());
		const wsDate = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate());
		const diffDays = Math.round((evDate - wsDate) / (1000 * 60 * 60 * 24));
		return diffDays;
	};
	
	events.forEach(ev => {
		if (!ev.start || !ev.end) return;
		const sdt = parseDateTime(ev.start);
		const edt = parseDateTime(ev.end);
		const d = dayIndex(sdt);
		
		// Skip events outside this week
		if (d < 0 || d > 6) return;
		const startHour = sdt.getHours() + sdt.getMinutes()/60;
		const endHour = edt.getHours() + edt.getMinutes()/60;
		
		if (startHour < 7 || startHour > 21) return; // Skip events outside view
		
		const top = (startHour - 7) * 50; // 50px per hour
		const height = Math.max(25, (endHour - startHour) * 50);
		const leftOffset = 60 + (d * (gridContainer.offsetWidth - 60) / 7);
		const width = (gridContainer.offsetWidth - 60) / 7;
	events.forEach(ev => {
		if (!ev.start || !ev.end) return;
		const sdt = parseDateTime(ev.start);
		const edt = parseDateTime(ev.end);
		const d = dayIndex(sdt);
		
		// Skip events outside this week
		if (d < 0 || d > 6) return;
		const startHour = sdt.getHours() + sdt.getMinutes()/60;
		const endHour = edt.getHours() + edt.getMinutes()/60;
		if (startHour < 7 || startHour > 21) return; // Skip events outside view
		
		const top = (startHour - 7) * 50; // 50px per hour
		const height = Math.max(25, (endHour - startHour) * 50);
		// Use the overall container width to avoid 0-width measurement glitches
		const containerWidth = container.getBoundingClientRect().width;
		const dayArea = Math.max(0, containerWidth - 60);
		const dayWidth = dayArea / 7;
		const leftOffset = 60 + (d * dayWidth);
		const width = dayWidth;
		
		// Priority colors
		const colors = {
			'URGENTE': { bg: 'rgba(239,68,68,.15)', border: 'rgba(239,68,68,.5)', left: '#ef4444' },
			'HAUTE': { bg: 'rgba(249,115,22,.15)', border: 'rgba(249,115,22,.5)', left: '#f97316' },
			'NORMALE': { bg: 'rgba(108,197,255,.15)', border: 'rgba(108,197,255,.4)', left: '#6cc5ff' },
			'BASSE': { bg: 'rgba(148,163,184,.15)', border: 'rgba(148,163,184,.4)', left: '#94a3b8' }
		};
		const color = colors[ev.priority] || colors['NORMALE'];
		
		const overlay = document.createElement('div');
		overlay.className = 'cal-event';
		overlay.style.position = 'absolute';
		overlay.style.left = `${leftOffset + 2}px`;
		overlay.style.width = `${width - 4}px`;
		overlay.style.top = `${top}px`;
		overlay.style.height = `${height}px`;
		overlay.style.background = color.bg;
		overlay.style.border = `1px solid ${color.border}`;
		overlay.style.borderLeft = `3px solid ${color.left}`;
		overlay.style.padding = '6px';
		overlay.style.boxSizing = 'border-box';
		overlay.style.fontSize = '12px';
		overlay.style.fontWeight = '600';
		overlay.style.color = 'var(--text)';
		overlay.style.overflow = 'hidden';
		overlay.style.cursor = 'pointer';
		overlay.style.borderRadius = '4px';
		overlay.style.transition = 'all .2s ease';
		overlay.style.whiteSpace = 'nowrap';
		overlay.style.textOverflow = 'ellipsis';
		overlay.title = `${ev.title}\n${sdt.toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'})} - ${edt.toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'})}\nPriorité: ${ev.priority}`;
		overlay.textContent = ev.title || 'Sans titre';
		
		const hoverBg = color.bg.replace('.15', '.25');
		const originalBg = color.bg;
		const hoverBg = color.bg.replace('.15', '.25');
		const originalBg = color.bg;
		overlay.addEventListener('mouseenter', () => {
			overlay.style.background = hoverBg;
			overlay.style.zIndex = '10';
			overlay.style.transform = 'scale(1.02)';
			overlay.style.boxShadow = '0 4px 12px rgba(0,0,0,.3)';
		});
		overlay.addEventListener('mouseleave', () => {
			overlay.style.background = originalBg;
			overlay.style.zIndex = '1';
			overlay.style.transform = 'scale(1)';
			overlay.style.boxShadow = 'none';
		});
		
		gridContainer.appendChild(overlay);
	});

	container.appendChild(gridContainer);
	
	// Show message if no events
	if (events.length === 0) {
		const msg = document.createElement('div');
		msg.style.textAlign = 'center';
		msg.style.padding = '40px';
		msg.style.color = 'var(--muted)';
		msg.style.fontSize = '14px';
		msg.textContent = 'Aucune activité pour cette semaine. Ajoutez-en depuis la page Activités.';
		container.appendChild(msg);
	}
}

document.addEventListener('DOMContentLoaded', ()=>{
	const prev = document.getElementById('prev');
	const next = document.getElementById('next');
	const today = document.getElementById('today');
	let base = new Date();
	const go = ()=> loadWeek(base);
	if (prev) prev.addEventListener('click', ()=>{ base.setDate(base.getDate()-7); go(); });
	if (next) next.addEventListener('click', ()=>{ base.setDate(base.getDate()+7); go(); });
	if (today) today.addEventListener('click', ()=>{ base = new Date(); go(); });
	go();
});

console.log('calendrier.js initialized');

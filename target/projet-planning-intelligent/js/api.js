const API = {
	listActivites: async (userId = 2) => {
		const r = await fetch(`activites?userId=${userId}`, { headers: { 'Accept':'application/json' }});
		return r.json();
	},
	createActivite: async (payload) => {
		const body = new URLSearchParams({ action: 'create', ...payload });
		const r = await fetch('activites', { method: 'POST', headers: { 'Content-Type':'application/x-www-form-urlencoded' }, body });
		return r.json();
	},
	updateActivite: async (payload) => {
		const body = new URLSearchParams({ action: 'update', ...payload });
		const r = await fetch('activites', { method: 'POST', headers: { 'Content-Type':'application/x-www-form-urlencoded' }, body });
		return r.json();
	},
	deleteActivite: async (id) => {
		const body = new URLSearchParams({ action: 'delete', id: String(id) });
		const r = await fetch('activites', { method: 'POST', headers: { 'Content-Type':'application/x-www-form-urlencoded' }, body });
		return r.json();
	},
	listPlanning: async (userId = 2, start, end) => {
		const r = await fetch(`planning?userId=${userId}&start=${start}&end=${end}`, { headers: { 'Accept':'application/json' }});
		return r.json();
	},
	listContraintes: async (userId = 2) => {
		const r = await fetch(`contraintes?userId=${userId}`, { headers: { 'Accept':'application/json' }});
		return r.json();
	},
	createHoraire: async ({ userId='2', jour, debut, fin, type='INDISPONIBLE' }) => {
		const body = new URLSearchParams({ scope: 'horaire', action: 'create', userId, jour, debut, fin, type });
		const r = await fetch('contraintes', { method: 'POST', headers: { 'Content-Type':'application/x-www-form-urlencoded' }, body });
		return r.json();
	},
	createPersonnelle: async ({ userId='2', debut, fin, motif='', type='AUTRE' }) => {
		const body = new URLSearchParams({ scope: 'personnelle', action: 'create', userId, debut, fin, motif, type });
		const r = await fetch('contraintes', { method: 'POST', headers: { 'Content-Type':'application/x-www-form-urlencoded' }, body });
		return r.json();
	},
	deleteContrainte: async (id) => {
		const body = new URLSearchParams({ action: 'delete', id: String(id) });
		const r = await fetch('contraintes', { method: 'POST', headers: { 'Content-Type':'application/x-www-form-urlencoded' }, body });
		return r.json();
	}
};

function fmtDateTimeLocal(value) {
	if (!value) return '';
	const dt = new Date(value);
	const pad = (n) => String(n).padStart(2, '0');
	return `${dt.getFullYear()}-${pad(dt.getMonth()+1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
}

function renderActivites(list) {
  const root = document.getElementById('activites');
  if (!root) return;
  root.innerHTML = '';
  if (!list.length) { 
    root.innerHTML = '<div class="card"><div class="card-body"><p class="muted" style="margin:0;text-align:center">Aucune activité pour le moment. Créez-en une ci-dessus.</p></div></div>'; 
    return; 
  }
  list.forEach(a => {
    const el = document.createElement('div');
    el.className = 'card';
    const priorityColors = {
      'URGENTE': 'danger',
      'HAUTE': 'warning',
      'NORMALE': 'muted',
      'BASSE': 'success'
    };
    const priorityClass = priorityColors[a.priorite] || 'muted';
    el.innerHTML = `
      <div class="card-body">
        <div class="space-between">
          <div style="flex:1">
            <strong>${a.titre}</strong>
            <div class="muted" style="font-size:12px;margin-top:4px">
              ${a.debut?.replace('T',' ')} → ${a.fin?.replace('T',' ')}
            </div>
            <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">
              <span class="chip ${priorityClass}">
                Priorité: ${a.priorite || 'NORMALE'}
              </span>
              ${a.categorieId ? `<span class="chip">Catégorie #${a.categorieId}</span>` : ''}
              ${a.description ? `<span class="chip" title="${a.description}">Description</span>` : ''}
            </div>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn secondary btn-sm" data-edit="${a.id}">Modifier</button>
            <button class="btn danger btn-sm" data-del="${a.id}">Supprimer</button>
          </div>
        </div>
      </div>`;
    root.appendChild(el);
  });

  root.querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-del');
      if (confirm('Supprimer cette activité ?')) {
        await API.deleteActivite(id);
        bootstrapActivites();
      }
    });
  });
  root.querySelectorAll('[data-edit]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = Number(btn.getAttribute('data-edit'));
      const a = list.find(x => x.id === id);
      if (!a) return;
      const f = document.getElementById('activity-form');
      f.querySelector('#id').value = a.id;
      f.querySelector('#titre').value = a.titre || '';
      f.querySelector('#description').value = a.description || '';
      f.querySelector('#debut').value = fmtDateTimeLocal(a.debut);
      f.querySelector('#fin').value = fmtDateTimeLocal(a.fin);
      f.querySelector('#categorieId').value = a.categorieId || '';
      f.querySelector('#priorite').value = a.priorite || 'NORMALE';
      f.scrollIntoView({ behavior: 'smooth' });
    });
  });
}async function bootstrapActivites() {
	const data = await API.listActivites();
	renderActivites(data);
}

document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('activity-form');
	if (form) {
		form.addEventListener('submit', async (e) => {
			e.preventDefault();
			const submitBtn = form.querySelector('button[type="submit"]');
			const originalText = submitBtn.textContent;
			submitBtn.disabled = true;
			submitBtn.textContent = 'Enregistrement...';
			
			try {
				const payload = {
					userId: '2',
					id: form.querySelector('#id').value,
					titre: form.querySelector('#titre').value,
					description: form.querySelector('#description').value,
					debut: form.querySelector('#debut').value,
					fin: form.querySelector('#fin').value,
					categorieId: form.querySelector('#categorieId').value,
					priorite: form.querySelector('#priorite').value,
					statut: 'PLANIFIE'
				};
				if (payload.id) {
					await API.updateActivite(payload);
				} else {
					await API.createActivite(payload);
				}
				form.reset();
				await bootstrapActivites();
				submitBtn.textContent = 'Enregistré';
				setTimeout(() => { submitBtn.textContent = originalText; }, 1500);
			} catch (err) {
				submitBtn.textContent = 'Erreur';
				setTimeout(() => { submitBtn.textContent = originalText; }, 2000);
				console.error(err);
			} finally {
				submitBtn.disabled = false;
			}
		});
		const resetBtn = document.getElementById('reset');
		if (resetBtn) resetBtn.addEventListener('click', () => {
			form.reset();
			form.querySelector('#id').value = '';
		});
	}
	
	// Planning page: constraints forms
	const fH = document.getElementById('form-horaire');
	if (fH) {
		fH.addEventListener('submit', async (e)=>{
			e.preventDefault();
			await API.createHoraire({
				userId: '2',
				jour: fH.querySelector('#jour').value,
				debut: fH.querySelector('#hdebut').value,
				fin: fH.querySelector('#hfin').value,
				type: fH.querySelector('#htype').value
			});
			alert('Contrainte horaire ajoutée');
		});
	}
	const fP = document.getElementById('form-personnelle');
	if (fP) {
		fP.addEventListener('submit', async (e)=>{
			e.preventDefault();
			await API.createPersonnelle({
				userId: '2',
				debut: fP.querySelector('#pdebut').value,
				fin: fP.querySelector('#pfin').value,
				motif: fP.querySelector('#pmotif').value,
				type: fP.querySelector('#ptype').value
			});
			alert('Contrainte personnelle ajoutée');
		});
	}
	
	bootstrapActivites();
});

console.log('api.js initialized');

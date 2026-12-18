// About page: the 100 point checklist
{
// ---- Edit rooms and tasks here ----
const CHECKLIST={
 "Bedrooms":["Cobwebs cleared from ceilings and corners", "Ceiling fan blades dusted", "Lamps and shades dusted", "Artwork and frames dusted", "Mirrors polished", "Window sills wiped down", "Wardrobes, drawers and other furniture dusted", "Bedside tables wiped", "Marks removed from walls", "Marks removed from doors", "Door frames dusted", "Handles and switches disinfected", "Skirting boards dusted", "Room tidied, then floors vacuumed or mopped"],
 "Bathrooms":["Cobwebs cleared", "Mirrors polished streak free", "Basins scrubbed", "Taps polished", "Vanity top wiped down", "Cupboard and drawer fronts wiped", "Shower cleaned", "Bath cleaned", "Toilet cleaned inside", "Toilet cleaned outside and around the base", "Towel rails wiped", "Soap and toothbrush holders wiped", "Window sills wiped down", "Marks removed from walls and doors", "Door frames and skirting boards dusted", "Handles and switches disinfected", "Bin emptied", "Floors vacuumed and mopped"],
 "Kitchen":["Cobwebs cleared", "Light fittings dusted", "Benchtops wiped down", "Splashback cleaned", "Cooktop cleaned and polished", "Range hood cleaned and polished", "Oven front cleaned", "Microwave cleaned inside", "Microwave cleaned outside", "Dishwasher front wiped", "Marks removed from the fridge exterior", "Sink scrubbed and polished", "Inside of the window over the sink cleaned", "Cupboard and drawer fronts wiped", "Marks removed from walls and doors", "Door frames dusted", "Skirting boards dusted", "Handles and switches disinfected", "Bin emptied", "Floors vacuumed and mopped"],
 "Dining room":["Dining table cleaned", "Chairs and other furniture dusted", "Light fittings dusted", "Artwork and frames dusted", "Window sills wiped down", "Doors and door frames wiped", "Skirting boards dusted", "Handles and switches disinfected", "Floors vacuumed or mopped"],
 "Living areas":["Cobwebs cleared", "Ceiling fan blades dusted", "Light fittings dusted", "Artwork and frames dusted", "Mirrors polished", "Coffee and side tables cleaned", "Furniture dusted", "Sofas vacuumed", "Cushions and surfaces straightened", "Window sills wiped down", "Marks removed from walls", "Doors and door frames wiped", "Skirting boards dusted", "Handles and switches disinfected", "Floors vacuumed or mopped"],
 "Home office":["Cobwebs cleared", "Ceiling fan blades dusted", "Desk wiped down", "Shelves and other furniture dusted", "Artwork and frames dusted", "Window sills wiped down", "Skirting boards dusted", "Handles and switches disinfected", "Floors vacuumed or mopped"],
 "Laundry":["Cobwebs cleared", "Washer and dryer wiped outside", "Laundry sink scrubbed", "Taps polished", "Bench wiped down", "Cupboard fronts wiped", "Marks removed from walls and doors", "Door frames dusted", "Skirting boards dusted", "Handles and switches disinfected", "Floors vacuumed and mopped"],
 "Whole home":["Light dust through every room", "Hallways and entry vacuumed or mopped", "Surface mould treated in wet areas, not including inside silicone", "Final walk-through before we leave"]};
// ---- One photo per room: file in images/ and a short description ----
const PHOTOS={
 "Bedrooms":["checklist-bedrooms.jpg","Made bed with fresh linen in a bright bedroom"],
 "Bathrooms":["checklist-bathrooms.jpg","Gloved hand wiping a glass shower screen with a squeegee"],
 "Kitchen":["checklist-kitchen.jpg","White and timber kitchen with a clear stone island bench"],
 "Dining room":["checklist-dining-room.jpg","Round timber dining table with four chairs beside tall windows"],
 "Living areas":["checklist-living-areas.jpg","Tidy living room with a cream sofa and round coffee table"],
 "Home office":["checklist-home-office.jpg","White desk with a computer, plants and tidy shelves"],
 "Laundry":["checklist-laundry.jpg","Woman sorting a laundry basket in front of a washer and dryer"],
 "Whole home":["checklist-whole-home.jpg","Open plan dining and living area with grey timber floors"]};
const names=Object.keys(CHECKLIST),tabs=document.getElementById('tabs'),panes=document.getElementById('panes'),shot=document.getElementById('shot');
shot.innerHTML=names.map(n=>`<img src="images/${PHOTOS[n][0]}" alt="${PHOTOS[n][1]}" width="1200" height="1200" loading="lazy">`).join('');
tabs.innerHTML=names.map((n,i)=>`<button role="tab" id="tab-${i}" aria-controls="pane-${i}">${n}</button>`).join('');
panes.innerHTML=names.map((n,i)=>`<div role="tabpanel" id="pane-${i}" aria-labelledby="tab-${i}"><div><h3>${n}</h3><span>${CHECKLIST[n].length} points</span></div><ul>${CHECKLIST[n].map((t,k)=>`<li style="--t:${(k*.035).toFixed(2)}s"><svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="M3 10.500l5 5L17.500 5"/></svg>${t}</li>`).join('')}</ul></div>`).join('');
const pick=(i,f)=>{[...tabs.children].forEach((t,k)=>{const on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panes.children[k].hidden=!on;shot.children[k].classList.toggle('on',on);shot.children[k].setAttribute('aria-hidden',!on)});if(f)tabs.children[i].focus()};
tabs.addEventListener('click',e=>{const t=e.target.closest('button');if(t)pick([...tabs.children].indexOf(t))});
tabs.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(([...tabs.children].indexOf(document.activeElement)+d+names.length)%names.length,true)}});
pick(0);
}

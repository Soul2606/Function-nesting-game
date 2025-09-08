
let points = 0

const tasks = []




function schedule(value, delay) {
	const task = {
		value:value,
		delay:delay,
		remainder:0
	}
	tasks.push(task)

	// returns a function to remove the task
	return ()=>tasks.splice(tasks.indexOf(task), 1)
}




function update(deltaTime) {
	//delta time in seconds
	for (const task of tasks) {
		const value = task.value
		const delay = task.delay

		task.remainder += value / delay * deltaTime
		points += Math.floor(task.remainder / value) * value
		task.remainder -= Math.floor(task.remainder / value) * value
	}
}




function createCard(inputs=[], returnValue) {
  // Card container
  const card = document.createElement('div');
  card.className = 'card';

  // Grid wrapper
  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.columnGap = '5px';
  grid.style.margin = '-1px -1px 0 -1px';

  // Slot 1
  const slot1 = document.createElement('div');
  slot1.className = 'card-slot';

  // "Value" description
  const descValue = document.createElement('p');
  descValue.className = 'card-slot-description';
  descValue.textContent = 'Value';

  // "Delay" description
  const descDelay = document.createElement('p');
  descDelay.className = 'card-slot-description';
  descDelay.textContent = 'Delay';

  // Slot 2
  const slot2 = document.createElement('div');
  slot2.className = 'card-slot';

  // Assemble grid
  grid.append(slot1, descValue, descDelay, slot2);
  card.append(grid);

  // Footer text
  const footer = document.createElement('p');
  footer.textContent = 'Production';
  card.append(footer);

  return card;
}


document.getElementById('card-table').appendChild(createCard())



schedule(1,1)


//setInterval(main, 50)
let now = Date.now()
function main() {
	// Delta time in seconds
	const deltaTime = (Date.now() - now) / 1000
	now = Date.now()

	update(deltaTime)

	document.getElementById('score').textContent = points

}

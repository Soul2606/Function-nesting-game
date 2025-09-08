//This is my solution, inspired by your approach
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


schedule(1,1)


setInterval(main, 50)
let now = Date.now()
function main() {
	// Delta time in seconds
	const deltaTime = (Date.now() - now) / 1000
	now = Date.now()

	update(deltaTime)

	document.getElementById('score').textContent = points

}

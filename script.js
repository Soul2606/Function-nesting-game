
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

setInterval(main, 50)

schedule(2,1)

let now = Date.now()
let remainder = 0
function main() {
	// Delta time in seconds
	const deltaTime = (Date.now() - now) / 1000
	now = Date.now()

	update(deltaTime)

	console.log(points)

}

//generalize
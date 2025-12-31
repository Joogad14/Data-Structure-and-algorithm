class taskScheduler {
    
    constructor() {
        this.queue = []
    }

    print() {
        return this.queue.length===0?'No task in this queue':this.queue
    }

    // Add a new task
    enqueue(task) {
        this.queue.push(task)
        console.log(`Task added: ${task}`)
    }

    // Process/remove the first task
    dequeue() {
        if (this.queue.length === 0) {
            console.log('The queue is empty, no task to process')
        } else {
            const task = this.queue.shift()
            console.log(`Processing task: ${task}`)
        }
    }

    // Check the next task to be processed
    front() {
        if (this.queue.length === 0) {
            return 'The queue is empty'
        } else {
            return this.queue.length === 1
                ? `Only one task: "${this.queue[0]}" in the queue`
                : `"${this.queue[0]}" is the next task to process`
        }
    }

    // Check the last task added
    end() {
        if (this.queue.length === 0) {
            return 'The queue is empty'
        } else {
            return this.queue.length === 1
                ? `Only one task: "${this.queue[this.queue.length - 1]}" is at the end`
                : `"${this.queue[this.queue.length - 1]}" is the last task in the queue`
        }
    }

    isEmpty() {
        return this.queue.length < 1 ? true : false
    }

}

const scheduler = new taskScheduler()

scheduler.enqueue('Send welcome email')
scheduler.enqueue('Upload report file')
scheduler.enqueue('Generate invoice')
scheduler.enqueue('Send SMS notification')

scheduler.dequeue()  // process first task

console.log(scheduler.print())
console.log(scheduler.front())
console.log(scheduler.end())
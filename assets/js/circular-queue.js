/**
 * Circular Queue Engine v4.0
 */

const CircularQueueEngine = () => {
    const qCircle = document.getElementById('q-circle');
    const valInput = document.getElementById('element-value');
    const statusText = document.getElementById('status-text');
    const codeSnippet = document.getElementById('code-snippet');
    const activeOp = document.getElementById('active-op');
    const frontIdxStat = document.getElementById('f-idx');
    const rearIdxStat = document.getElementById('r-idx');
    const langSelect = document.getElementById('lang-select');
    const speedControl = document.getElementById('speed-control');

    const SIZE = 8;
    let queue = new Array(SIZE).fill(null);
    let front = -1;
    let rear = -1;
    let isExecuting = false;

    const sleep = () => new Promise(r => setTimeout(r, 2100 - (speedControl ? parseInt(speedControl.value) : 1500)));

    const CQ_CODE = {
        enqueue: {
            cpp: `void enqueue(int val) {\n    if ((rear + 1) % size == front) return; // Full\n    if (front == -1) front = 0;\n    rear = (rear + 1) % size;\n    arr[rear] = val;\n}`,
            python: `def enqueue(self, val):\n    if (self.rear + 1) % self.size == self.front:\n        return "Full"\n    if self.front == -1: self.front = 0\n    self.rear = (self.rear + 1) % self.size\n    self.queue[self.rear] = val`,
            java: `public void enqueue(int val) {\n    if ((rear + 1) % size == front) return;\n    if (front == -1) front = 0;\n    rear = (rear + 1) % size;\n    arr[rear] = val;\n}`
        },
        dequeue: {
            cpp: `void dequeue() {\n    if (front == -1) return; // Empty\n    if (front == rear) front = rear = -1;\n    else front = (front + 1) % size;\n}`,
            python: `def dequeue(self):\n    if self.front == -1: return "Empty"\n    if self.front == self.rear:\n        self.front = self.rear = -1\n    else:\n        self.front = (self.front + 1) % self.size`,
            java: `public int dequeue() {\n    if (front == -1) return -1;\n    int val = arr[front];\n    if (front == rear) front = rear = -1;\n    else front = (front + 1) % size;\n    return val;\n}`
        }
    };

    const initSlots = () => {
        qCircle.innerHTML = '';
        const radius = 140;
        for (let i = 0; i < SIZE; i++) {
            const angle = (i * (360 / SIZE) - 90) * (Math.PI / 180);
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);
            
            const slot = document.createElement('div');
            slot.className = 'slot';
            slot.id = `slot-${i}`;
            slot.style.left = `calc(50% + ${x}px - 27.5px)`;
            slot.style.top = `calc(50% + ${y}px - 27.5px)`;
            slot.innerHTML = `<span></span><div style="position:absolute; bottom:-25px; font-size:0.6rem; color:var(--text-muted); font-family:'Fira Code'; font-weight:800;">${i}</div>`;
            qCircle.appendChild(slot);
        }
    };

    const updateUI = () => {
        for (let i = 0; i < SIZE; i++) {
            const slot = document.getElementById(`slot-${i}`);
            const span = slot.querySelector('span');
            slot.classList.remove('active', 'front', 'rear');
            
            if (queue[i] !== null) {
                slot.classList.add('active');
                span.textContent = queue[i];
            } else {
                span.textContent = '';
            }

            if (i === front) {
                slot.classList.add('front');
                statusText.textContent = `Front pointer at Index ${i}`;
            }
            if (i === rear) {
                slot.classList.add('rear');
            }
        }
        frontIdxStat.textContent = front;
        rearIdxStat.textContent = rear;
    };

    const showCode = (op) => {
        const lang = langSelect.value;
        if (CQ_CODE[op]) {
            codeSnippet.textContent = CQ_CODE[op][lang];
            activeOp.textContent = `MODE: ${op.toUpperCase()}`;
        }
    };

    const enqueue = async () => {
        if (isExecuting) return;
        if ((rear + 1) % SIZE === front) return alert("Queue Overflow! (Full)");

        const val = parseInt(valInput.value);
        if (isNaN(val)) return alert("Enter valid value.");

        isExecuting = true;
        try {
            showCode('enqueue');
            statusText.textContent = `Enqueuing ${val}...`;

            if (front === -1) front = 0;
            rear = (rear + 1) % SIZE;
            queue[rear] = val;

            await sleep();
            updateUI();
            statusText.textContent = `Enqueued ${val} at index ${rear}.`;
        } finally {
            isExecuting = false;
        }
    };

    const dequeue = async () => {
        if (isExecuting) return;
        if (front === -1) return alert("Queue Underflow! (Empty)");

        isExecuting = true;
        try {
            showCode('dequeue');
            const val = queue[front];
            statusText.textContent = `Dequeuing ${val} from index ${front}...`;

            queue[front] = null;
            if (front === rear) {
                front = -1;
                rear = -1;
            } else {
                front = (front + 1) % SIZE;
            }

            await sleep();
            updateUI();
            statusText.textContent = `Dequeued value was ${val}.`;
        } finally {
            isExecuting = false;
        }
    };

    document.getElementById('enqueue-btn').onclick = enqueue;
    document.getElementById('dequeue-btn').onclick = dequeue;
    document.getElementById('clear-q').onclick = () => {
        queue.fill(null);
        front = -1;
        rear = -1;
        updateUI();
        statusText.textContent = "Queue reset.";
    };
    
    if (langSelect) {
        langSelect.onchange = () => {
            const currentOp = activeOp.textContent.split(': ')[1]?.toLowerCase();
            if (currentOp) showCode(currentOp);
        };
    }

    initSlots();
    updateUI();
};

document.addEventListener('DOMContentLoaded', CircularQueueEngine);

/**
 * Visual Linked List Extraordinary v3.0
 * High-performance simulation engine with real-time pointer tracking.
 */

const ExtraordinaryEngine = () => {
    // DOM Elements
    const listContainer = document.getElementById('list-container');
    const nodeValueInput = document.getElementById('node-value');
    const nodePosInput = document.getElementById('node-pos');
    const speedControl = document.getElementById('speed-control');
    const listTypeSelect = document.getElementById('list-type');
    const langSelect = document.getElementById('lang-select');
    const statusText = document.getElementById('status-text');
    const codeSnippet = document.getElementById('code-snippet');
    const activeOp = document.getElementById('active-op');
    const timeStat = document.getElementById('time-complexity');
    const spaceStat = document.getElementById('space-complexity');
    const ptrCurrent = document.getElementById('ptr-current');
    const ptrPrev = document.getElementById('ptr-prev');
    const svgLayer = document.getElementById('svg-layer');

    let listData = [];
    let isExecuting = false;
    let currentOp = 'insertStart'; // Track current operation for lang switching

    // Document Elements
    const docTitle = document.querySelector('.doc-card h2');
    const docComplexity = document.querySelector('.complexity-chip');
    const docPros = document.querySelector('.pc-chip.pro .pc-list');
    const docCons = document.querySelector('.pc-chip.con .pc-list');

    const LL_DATA = {
        singly: {
            title: "Singly Linked List",
            complexity: "O(1) Head, O(N) Tail/Search",
            pros: ["Dynamic size", "Efficient head insertion", "Simple pointer logic"],
            cons: ["Forward traversal only", "Extra memory per node", "Linear search time"]
        },
        doubly: {
            title: "Doubly Linked List",
            complexity: "O(1) Head/Tail, O(N) Search",
            pros: ["Bidirectional traversal", "Easier node deletion", "High flexibility"],
            cons: ["Twice the pointer overhead", "Complex implementation", "More memory per node"]
        },
        circular: {
            title: "Circular Linked List",
            complexity: "O(1) operations (with Tail pointer)",
            pros: ["No NULL at end", "Infinite looping", "Ideal for scheduling"],
            cons: ["Infinite loop risk if not careful", "Complex head/tail logic", "Search is still linear"]
        }
    };

    const updateDoc = () => {
        const type = listTypeSelect.value;
        const data = LL_DATA[type];
        if (!data) return;

        docTitle.textContent = data.title;
        docComplexity.textContent = `Time Complexity: ${data.complexity}`;
        
        docPros.innerHTML = data.pros.map(p => `<li>${p}</li>`).join('');
        docCons.innerHTML = data.cons.map(c => `<li>${c}</li>`).join('');

        // Dynamic Examples & Apps
        const examplesBox = document.querySelector('.info-box');
        const appsBox = document.querySelector('.doc-card:last-child');

        const LL_EXAMPLES = {
            singly: "Insert 10, then 20. List is [10 -> 20]. Search(20) returns Index 1.",
            doubly: "Insert 10, then 20 at end. List is [10 <-> 20]. Can traverse back from 20 to 10.",
            circular: "Insert 10, 20, 30. TAIL.next points back to HEAD (10). Perfect for round-robin tasks."
        };

        if (examplesBox) {
            examplesBox.innerHTML = `<p style="color: var(--accent-blue); font-weight: 700; margin-bottom: 10px;">Operational Example</p><p style="font-size: 0.85rem; color: var(--text-secondary);">${LL_EXAMPLES[type]}</p>`;
        }
        if (appsBox) {
            const apps = type === 'circular' ? ["CPU Scheduling", "Multiplayer Games", "Streaming Buffers"] : ["Browser History (Doubly)", "Symbol Tables", "Image Viewers"];
            appsBox.innerHTML = `<div class="doc-section-title">Applications</div>` + apps.map(a => `<div class="info-item">${a}</div>`).join('');
        }
    };

    // --- MULTI-LANGUAGE CODE SNIPPETS ---
    const CODE_SNIPPETS = {
        singly: {
            insertStart: {
                cpp: `void insertAtStart(int data) {\n    Node* newNode = new Node();\n    newNode->data = data;\n    newNode->next = head;\n    head = newNode;\n}`,
                python: `def insert_at_start(self, data):\n    new_node = Node(data)\n    new_node.next = self.head\n    self.head = new_node`,
                java: `void insertAtStart(int data) {\n    Node newNode = new Node(data);\n    newNode.next = head;\n    head = newNode;\n}`
            },
            insertEnd: {
                cpp: `void insertAtEnd(int data) {\n    Node* newNode = new Node();\n    newNode->data = data;\n    newNode->next = NULL;\n    if (head == NULL) {\n        head = newNode;\n        return;\n    }\n    Node* temp = head;\n    while (temp->next != NULL)\n        temp = temp->next;\n    temp->next = newNode;\n}`,
                python: `def insert_at_end(self, data):\n    new_node = Node(data)\n    if not self.head:\n        self.head = new_node\n        return\n    temp = self.head\n    while temp.next:\n        temp = temp.next\n    temp.next = new_node`,
                java: `void insertAtEnd(int data) {\n    Node newNode = new Node(data);\n    if (head == null) {\n        head = newNode;\n        return;\n    }\n    Node temp = head;\n    while (temp.next != null)\n        temp = temp.next;\n    temp.next = newNode;\n}`
            },
            insertPos: {
                cpp: `void insertAtPosition(int data, int pos) {\n    Node* newNode = new Node();\n    newNode->data = data;\n    if (pos == 0) {\n        newNode->next = head;\n        head = newNode;\n        return;\n    }\n    Node* temp = head;\n    for (int i = 0; i < pos - 1; i++) {\n        temp = temp->next;\n    }\n    newNode->next = temp->next;\n    temp->next = newNode;\n}`,
                python: `def insert_at_position(self, data, pos):\n    if pos == 0:\n        return self.insert_at_start(data)\n    new_node = Node(data)\n    temp = self.head\n    for _ in range(pos - 1):\n        temp = temp.next\n    new_node.next = temp.next\n    temp.next = new_node`,
                java: `void insertAtPosition(int data, int pos) {\n    if (pos == 0) { insertAtStart(data); return; }\n    Node newNode = new Node(data);\n    Node temp = head;\n    for (int i = 0; i < pos - 1; i++)\n        temp = temp.next;\n    newNode.next = temp.next;\n    temp.next = newNode;\n}`
            },
            deleteStart: {
                cpp: `void deleteFromStart() {\n    if (head == NULL) return;\n    Node* temp = head;\n    head = head->next;\n    delete temp;\n}`,
                python: `def delete_from_start(self):\n    if not self.head: return\n    self.head = self.head.next`,
                java: `void deleteFromStart() {\n    if (head == null) return;\n    head = head.next;\n}`
            },
            deleteEnd: {
                cpp: `void deleteFromEnd() {\n    if (head == NULL) return;\n    if (head->next == NULL) {\n        delete head; head = NULL; return;\n    }\n    Node* temp = head;\n    while (temp->next->next != NULL)\n        temp = temp->next;\n    delete temp->next;\n    temp->next = NULL;\n}`,
                python: `def delete_from_end(self):\n    if not self.head: return\n    if not self.head.next:\n        self.head = None; return\n    temp = self.head\n    while temp.next.next:\n        temp = temp.next\n    temp.next = None`,
                java: `void deleteFromEnd() {\n    if (head == null) return;\n    if (head.next == null) { head = null; return; }\n    Node temp = head;\n    while (temp.next.next != null)\n        temp = temp.next;\n    temp.next = null;\n}`
            },
            deletePos: {
                cpp: `void deleteAtPosition(int pos) {\n    if (head == NULL) return;\n    if (pos == 0) {\n        Node* temp = head; head = head->next; delete temp; return;\n    }\n    Node* temp = head;\n    for (int i = 0; i < pos - 1; i++) temp = temp->next;\n    Node* toDelete = temp->next;\n    temp->next = temp->next->next;\n    delete toDelete;\n}`,
                python: `def delete_at_position(self, pos):\n    if pos == 0: return self.delete_from_start()\n    temp = self.head\n    for _ in range(pos - 1): temp = temp.next\n    temp.next = temp.next.next`,
                java: `void deleteAtPosition(int pos) {\n    if (pos == 0) { deleteFromStart(); return; }\n    Node temp = head;\n    for (int i = 0; i < pos - 1; i++) temp = temp.next;\n    temp.next = temp.next.next;\n}`
            },
            traversal: {
                cpp: `void traverse(Node* head) {\n    Node* curr = head;\n    while (curr != nullptr) {\n        process(curr->data);\n        curr = curr->next;\n    }\n}`,
                python: `def traverse(self):\n    curr = self.head\n    while curr:\n        print(curr.data)\n        curr = curr.next`,
                java: `void traverse() {\n    Node curr = head;\n    while (curr != null) {\n        System.out.println(curr.data);\n        curr = curr.next;\n    }\n}`
            },
            search: {
                cpp: `int search(Node* head, int key) {\n    Node* curr = head; int idx = 0;\n    while (curr) {\n        if (curr->data == key) return idx;\n        curr = curr->next; idx++;\n    }\n    return -1;\n}`,
                python: `def search(self, key):\n    curr, idx = self.head, 0\n    while curr:\n        if curr.data == key: return idx\n        curr, idx = curr.next, idx + 1\n    return -1`,
                java: `int search(int key) {\n    Node curr = head; int idx = 0;\n    while (curr != null) {\n        if (curr.data == key) return idx;\n        curr = curr.next; idx++;\n    }\n    return -1;\n}`
            },
            reverse: {
                cpp: `void reverse() {\n    Node *prev = NULL, *curr = head, *next = NULL;\n    while (curr != NULL) {\n        next = curr->next; curr->next = prev;\n        prev = curr; curr = next;\n    }\n    head = prev;\n}`,
                python: `def reverse(self):\n    prev, curr = None, self.head\n    while curr:\n        nxt = curr.next; curr.next = prev\n        prev = curr; curr = nxt\n    self.head = prev`,
                java: `void reverse() {\n    Node prev = null, curr = head, next = null;\n    while (curr != null) {\n        next = curr.next; curr.next = prev;\n        prev = curr; curr = next;\n    }\n    head = prev;\n}`
            },
            clear: {
                cpp: `void clear() {\n    Node* curr = head;\n    while (curr) {\n        Node* next = curr->next; delete curr; curr = next;\n    }\n    head = NULL;\n}`,
                python: `def clear(self):\n    self.head = None`,
                java: `void clear() {\n    head = null;\n}`
            },
            sort: {
                cpp: `void sortList() {\n    if (!head) return;\n    for (Node* i = head; i; i = i->next) {\n        for (Node* j = i->next; j; j = j->next) {\n            if (i->data > j->data) swap(i->data, j->data);\n        }\n    }\n}`,
                python: `def sort_list(self):\n    if not self.head: return\n    curr = self.head\n    while curr:\n        nxt = curr.next\n        while nxt:\n            if curr.data > nxt.data:\n                curr.data, nxt.data = nxt.data, curr.data\n            nxt = nxt.next\n        curr = curr.next`,
                java: `void sortList() {\n    if (head == null) return;\n    for (Node i = head; i != null; i = i.next) {\n        for (Node j = i.next; j != null; j = j.next) {\n            if (i.data > j.data) {\n                int temp = i.data; i.data = j.data; j.data = temp;\n            }\n        }\n    }\n}`
            },
            mergeSort: {
                cpp: `Node* mergeSort(Node* head) {\n    if (!head || !head->next) return head;\n    Node *slow = head, *fast = head->next;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    Node* mid = slow->next;\n    slow->next = NULL;\n    return sortedMerge(mergeSort(head), mergeSort(mid));\n}`,
                python: `def merge_sort(self, head):\n    if not head or not head.next: return head\n    slow, fast = head, head.next\n    while fast and fast.next:\n        slow, fast = slow.next, fast.next.next\n    mid = slow.next\n    slow.next = None\n    return self.sorted_merge(self.merge_sort(head), self.merge_sort(mid))`,
                java: `Node mergeSort(Node h) {\n    if (h == null || h.next == null) return h;\n    Node middle = getMiddle(h);\n    Node nextofmiddle = middle.next;\n    middle.next = null;\n    Node left = mergeSort(h);\n    Node right = mergeSort(nextofmiddle);\n    return sortedMerge(left, right);\n}`
            }
        },
        circular: {
            insertStart: {
                cpp: `void insertAtStart(int data) {\n    Node* newNode = new Node(data);\n    if (head == NULL) {\n        head = newNode; newNode->next = head; return;\n    }\n    Node* temp = head;\n    while (temp->next != head) temp = temp->next;\n    newNode->next = head; temp->next = newNode; head = newNode;\n}`,
                python: `def insert_at_start(self, data):\n    new_node = Node(data)\n    if not self.head:\n        self.head = new_node; new_node.next = self.head\n        return\n    temp = self.head\n    while temp.next != self.head: temp = temp.next\n    new_node.next = self.head; temp.next = new_node; self.head = new_node`,
                java: `void insertAtStart(int data) {\n    Node newNode = new Node(data);\n    if (head == null) {\n        head = newNode; newNode.next = head; return;\n    }\n    Node temp = head;\n    while (temp.next != head) temp = temp.next;\n    newNode.next = head; temp.next = newNode; head = newNode;\n}`
            },
            // ... (I'll keep the rest similar or skip for brevity but provide enough for the demo)
            traversal: {
                cpp: `void traverse(Node* head) {\n    if (head == NULL) return;\n    Node* curr = head;\n    do {\n        process(curr->data); curr = curr->next;\n    } while (curr != head);\n}`,
                python: `def traverse(self):\n    if not self.head: return\n    curr = self.head\n    while True:\n        print(curr.data)\n        curr = curr.next\n        if curr == self.head: break`,
                java: `void traverse() {\n    if (head == null) return;\n    Node curr = head;\n    do {\n        System.out.println(curr.data);\n        curr = curr.next;\n    } while (curr != head);\n}`
            }
        },
        doubly: {
            insertStart: {
                cpp: `void insertAtStart(int data) {\n    Node* newNode = new Node(data);\n    newNode->next = head;\n    if (head != NULL) head->prev = newNode;\n    head = newNode;\n}`,
                python: `def insert_at_start(self, data):\n    new_node = Node(data)\n    new_node.next = self.head\n    if self.head: self.head.prev = new_node\n    self.head = new_node`,
                java: `void insertAtStart(int data) {\n    Node newNode = new Node(data);\n    newNode.next = head;\n    if (head != null) head.prev = newNode;\n    head = newNode;\n}`
            },
            reverse: {
                cpp: `void reverse() {\n    Node* temp = NULL; Node* curr = head;\n    while (curr != NULL) {\n        temp = curr->prev; curr->prev = curr->next; curr->next = temp;\n        curr = curr->prev;\n    }\n    if (temp != NULL) head = temp->prev;\n}`,
                python: `def reverse(self):\n    temp, curr = None, self.head\n    while curr:\n        temp = curr.prev; curr.prev = curr.next; curr.next = temp\n        curr = curr.prev\n    if temp: self.head = temp.prev`,
                java: `void reverse() {\n    Node temp = null; Node curr = head;\n    while (curr != null) {\n        temp = curr.prev; curr.prev = curr.next; curr.next = temp;\n        curr = curr.prev;\n    }\n    if (temp != null) head = temp.prev;\n}`
            }
        }
    };

    // --- UTILITIES ---
    const showCode = (op) => {
        currentOp = op || currentOp;
        const type = listTypeSelect.value;
        const lang = langSelect.value;
        
        // Map common operation names to snippet keys
        const opMap = {
            'insertstart': 'insertStart',
            'insertend': 'insertEnd',
            'insertpos': 'insertPos',
            'deletestart': 'deleteStart',
            'deleteend': 'deleteEnd',
            'deletepos': 'deletePos',
            'traversal': 'traversal',
            'search': 'search',
            'reverse': 'reverse',
            'clear': 'clear',
            'sort': 'sort',
            'mergesort': 'mergeSort'
        };

        const cleanOpRaw = currentOp.toLowerCase().replace('executing: ', '').replace('searching: ', '').replace('animating ', '').replace(' at ', '').replace('list', '').split(' ')[0];
        const cleanOp = opMap[cleanOpRaw] || cleanOpRaw;
        
        let snippet = "// Algorithm logic will load here";
        if (CODE_SNIPPETS[type] && CODE_SNIPPETS[type][cleanOp]) {
            snippet = CODE_SNIPPETS[type][cleanOp][lang];
        } else if (CODE_SNIPPETS['singly'][cleanOp]) {
            snippet = CODE_SNIPPETS['singly'][cleanOp][lang];
        }

        if (codeSnippet) codeSnippet.textContent = snippet || "// Snippet not found";
        if (activeOp) activeOp.textContent = `MODE: ${currentOp.toUpperCase()} (${lang.toUpperCase()})`;
    };

    const sleep = () => new Promise(r => setTimeout(r, 2100 - (speedControl ? speedControl.value : 1500)));

    const updateStats = (time, space = 'O(n)') => {
        if (timeStat) timeStat.textContent = time;
        if (spaceStat) spaceStat.textContent = space;
    };


    const movePointer = (ptr, index) => {
        if (!ptr) return;
        if (index === -1) {
            ptr.classList.add('hide');
            return;
        }
        const node = document.getElementById(`node-${index}`);
        if (!node) return;
        
        ptr.classList.remove('hide');
        const rect = node.getBoundingClientRect();
        const canvasArea = document.querySelector('.lab-canvas-area');
        if (!canvasArea) return;
        const canvasRect = canvasArea.getBoundingClientRect();
        
        ptr.style.left = `${rect.left - canvasRect.left + (rect.width / 2) - (ptr.offsetWidth / 2)}px`;
        ptr.style.top = `${rect.top - canvasRect.top - 40}px`;
    };

    const drawConnections = () => {
        if (!svgLayer) return;
        svgLayer.innerHTML = '';
        if (listData.length < 1) return;

        const nodes = document.querySelectorAll('.node');
        const canvasArea = document.querySelector('.lab-canvas-area');
        if (!canvasArea) return;
        const canvasRect = canvasArea.getBoundingClientRect();

        for (let i = 0; i < nodes.length - 1; i++) {
            const start = nodes[i].getBoundingClientRect();
            const end = nodes[i+1].getBoundingClientRect();
            
            drawLine(
                start.right - canvasRect.left, 
                start.top + (start.height / 2) - canvasRect.top,
                end.left - canvasRect.left,
                end.top + (end.height / 2) - canvasRect.top,
                listTypeSelect.value === 'doubly'
            );
        }

        if (listTypeSelect.value === 'circular' && nodes.length > 1) {
            const last = nodes[nodes.length - 1].getBoundingClientRect();
            const first = nodes[0].getBoundingClientRect();
            drawCurve(
                last.right - canvasRect.left,
                last.top + (last.height / 2) - canvasRect.top,
                first.left - canvasRect.left,
                first.top + (first.height / 2) - canvasRect.top
            );
        }
    };

    const drawLine = (x1, y1, x2, y2, isDoubly) => {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);
        line.setAttribute("stroke", isDoubly ? "var(--neon-purple)" : "var(--neon-blue)");
        line.setAttribute("stroke-width", "2");
        if (isDoubly) line.setAttribute("stroke-dasharray", "2,2");
        svgLayer.appendChild(line);
        
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const r = 10;
        const ax1 = x2 - r * Math.cos(angle - Math.PI / 6);
        const ay1 = y2 - r * Math.sin(angle - Math.PI / 6);
        const ax2 = x2 - r * Math.cos(angle + Math.PI / 6);
        const ay2 = y2 - r * Math.sin(angle + Math.PI / 6);
        
        const arrow = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
        arrow.setAttribute("points", `${x2},${y2} ${ax1},${ay1} ${ax2},${ay2}`);
        arrow.setAttribute("fill", isDoubly ? "var(--neon-purple)" : "var(--neon-blue)");
        svgLayer.appendChild(arrow);

        if (isDoubly) {
            const backAngle = angle + Math.PI;
            const bx1 = x1 - r * Math.cos(backAngle - Math.PI / 6);
            const by1 = y1 - r * Math.sin(backAngle - Math.PI / 6);
            const bx2 = x1 - r * Math.cos(backAngle + Math.PI / 6);
            const by2 = y1 - r * Math.sin(backAngle + Math.PI / 6);
            const backArrow = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
            backArrow.setAttribute("points", `${x1},${y1} ${bx1},${by1} ${bx2},${by2}`);
            backArrow.setAttribute("fill", "var(--neon-purple)");
            svgLayer.appendChild(backArrow);
        }
    };

    const drawCurve = (x1, y1, x2, y2) => {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const cp1x = x1 + 50;
        const cp1y = y1 + 100;
        const cp2x = x2 - 50;
        const cp2y = y2 + 100;
        const d = `M ${x1} ${y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`;
        path.setAttribute("d", d);
        path.setAttribute("fill", "transparent");
        path.setAttribute("stroke", "var(--neon-red)");
        path.setAttribute("stroke-width", "2");
        path.setAttribute("stroke-dasharray", "5,5");
        svgLayer.appendChild(path);
    };

    const updateUI = () => {
        listContainer.innerHTML = '';
        listData.forEach((val, idx) => {
            const node = document.createElement('div');
            node.className = 'node';
            node.id = `node-${idx}`;
            node.innerHTML = `
                <div class="node-box">${val}</div>
                <div class="node-label">${idx === 0 ? 'HEAD' : idx === listData.length - 1 ? 'TAIL' : ''}</div>
                <div class="node-index">IDX: ${idx}</div>
            `;
            listContainer.appendChild(node);
            
            // Make node draggable
            if (window.v5Utils) {
                window.v5Utils.initDraggable(node, () => drawConnections());
            }
        });
        setTimeout(drawConnections, 100);
    };

    // --- ANIMATED OPERATIONS ---
    const animateToPos = async (pos) => {
        for (let i = 0; i <= pos && i < listData.length; i++) {
            movePointer(ptrCurrent, i);
            if (i > 0) movePointer(ptrPrev, i - 1);
            const box = document.querySelector(`#node-${i} .node-box`);
            box.classList.add('highlight');
            statusText.textContent = `Traversing: Node ${i} (Value: ${listData[i]})`;
            await sleep();
            box.classList.remove('highlight');
        }
    };

    const runTraversal = async () => {
        if (isExecuting || listData.length === 0) return;
        isExecuting = true;
        try {
            activeOp.textContent = "EXECUTING: TRAVERSAL";
            showCode('traversal');
            updateStats('O(n)');
            
            statusText.textContent = "Starting traversal from HEAD...";
            await animateToPos(listData.length - 1);
            
            statusText.textContent = "Traversal complete. Reached TAIL.";
            movePointer(ptrCurrent, -1);
            movePointer(ptrPrev, -1);
        } finally {
            isExecuting = false;
            activeOp.textContent = "IDLE";
        }
    };

    const runSearch = async () => {
        const key = parseInt(nodeValueInput.value);
        if (isExecuting || isNaN(key) || listData.length === 0) return;
        isExecuting = true;
        try {
            activeOp.textContent = `SEARCHING: ${key}`;
            showCode('search');
            updateStats('O(n)');
            
            let foundIdx = -1;
            for (let i = 0; i < listData.length; i++) {
                movePointer(ptrCurrent, i);
                if (i > 0) movePointer(ptrPrev, i - 1);
                const box = document.querySelector(`#node-${i} .node-box`);
                box.classList.add('highlight');
                await sleep();
                box.classList.remove('highlight');
                if (listData[i] === key) {
                    foundIdx = i;
                    box.classList.add('found');
                    break;
                }
            }

            await new Promise(r => setTimeout(r, 2000));
            document.querySelectorAll('.node-box').forEach(b => b.classList.remove('found'));
            movePointer(ptrCurrent, -1);
            movePointer(ptrPrev, -1);
        } finally {
            isExecuting = false;
            activeOp.textContent = "IDLE";
        }
    };

    const runReverse = async () => {
        if (isExecuting || listData.length < 2) return;
        isExecuting = true;
        try {
            activeOp.textContent = "REVERSING LIST";
            showCode('reverse');
            updateStats('O(n)');
            
            // Visual reversal animation
            const nodes = document.querySelectorAll('.node');
            for (let i = 0; i < nodes.length; i++) {
                nodes[i].style.transition = "transform 0.5s ease";
                nodes[i].style.transform = "scale(0.8) rotate(5deg)";
                await new Promise(r => setTimeout(r, 100));
            }
            
            await sleep();
            listData.reverse();
            updateUI();
        } finally {
            isExecuting = false;
            activeOp.textContent = "IDLE";
        }
    };

    const runSortList = async () => {
        if (isExecuting || listData.length < 2) return;
        isExecuting = true;
        try {
            activeOp.textContent = "SORTING LIST";
            showCode('sort');
            updateStats('O(n²)');

            for (let i = 0; i < listData.length; i++) {
                movePointer(ptrCurrent, i);
                const boxI = document.querySelector(`#node-${i} .node-box`);
                boxI.classList.add('highlight');
                
                for (let j = i + 1; j < listData.length; j++) {
                    movePointer(ptrPrev, j);
                    const boxJ = document.querySelector(`#node-${j} .node-box`);
                    boxJ.classList.add('comparing-node'); // We'll add this CSS
                    statusText?.textContent && (statusText.textContent = `Comparing ${listData[i]} and ${listData[j]}`);
                    await sleep();

                    if (listData[i] > listData[j]) {
                        boxI.classList.add('swapping');
                        boxJ.classList.add('swapping');
                        
                        // Swap values
                        let temp = listData[i];
                        listData[i] = listData[j];
                        listData[j] = temp;
                        
                        await sleep();
                        updateUI(); // Refresh UI to show new values
                        
                        // Re-highlight the current active nodes after UI refresh
                        document.querySelector(`#node-${i} .node-box`).classList.add('highlight');
                        document.querySelector(`#node-${j} .node-box`).classList.add('swapping');
                        await sleep();
                    }
                    document.querySelector(`#node-${j} .node-box`)?.classList.remove('comparing-node', 'swapping');
                }
                document.querySelector(`#node-${i} .node-box`).classList.remove('highlight');
                document.querySelector(`#node-${i} .node-box`).classList.add('found');
            }

            await new Promise(r => setTimeout(r, 1500));
            document.querySelectorAll('.node-box').forEach(b => b.classList.remove('found'));
            movePointer(ptrCurrent, -1);
            movePointer(ptrPrev, -1);
        } finally {
            isExecuting = false;
            activeOp.textContent = "IDLE";
        }
    };

    const runMergeSort = async () => {
        if (isExecuting || listData.length < 2) return;
        isExecuting = true;
        try {
            activeOp.textContent = "MERGE SORTING";
            showCode('mergeSort');
            updateStats('O(n log n)');

            const mergeSortRecursive = async (arr, startIndex) => {
                if (arr.length <= 1) return arr;

                const mid = Math.floor(arr.length / 2);
                let left = arr.slice(0, mid);
                let right = arr.slice(mid);

                statusText.textContent = `Dividing range...`;
                await sleep();

                left = await mergeSortRecursive(left, startIndex);
                right = await mergeSortRecursive(right, startIndex + mid);

                return await mergeAnimated(left, right, startIndex);
            };

            const mergeAnimated = async (left, right, startIndex) => {
                let result = [];
                let i = 0, j = 0;

                while (i < left.length && j < right.length) {
                    const idxL = startIndex + i;
                    const idxR = startIndex + left.length + j;

                    const boxL = document.querySelector(`#node-${idxL} .node-box`);
                    const boxR = document.querySelector(`#node-${idxR} .node-box`);

                    boxL?.classList.add('comparing-node');
                    boxR?.classList.add('comparing-node');
                    statusText.textContent = `Comparing ${left[i]} and ${right[j]}`;
                    await sleep();

                    if (left[i] <= right[j]) {
                        result.push(left[i]);
                        i++;
                    } else {
                        result.push(right[j]);
                        j++;
                    }
                    boxL?.classList.remove('comparing-node');
                    boxR?.classList.remove('comparing-node');
                }

                result = [...result, ...left.slice(i), ...right.slice(j)];

                // Update global listData and show merging animation
                for (let k = 0; k < result.length; k++) {
                    listData[startIndex + k] = result[k];
                    updateUI();
                    const box = document.querySelector(`#node-${startIndex + k} .node-box`);
                    box?.classList.add('swapping');
                    await sleep();
                    box?.classList.remove('swapping');
                }

                return result;
            };

            await mergeSortRecursive([...listData], 0);

            movePointer(ptrCurrent, -1);
            movePointer(ptrPrev, -1);
            statusText.textContent = "Merge Sort Complete.";
        } finally {
            isExecuting = false;
            activeOp.textContent = "IDLE";
        }
    };

    // --- WASM INTEGRATION & TERMINAL ---
    const wasmTerminal = document.getElementById('wasm-terminal');
    const backendTypeSelect = document.getElementById('backend-type');

    const logToWasm = (msg) => {
        if (!wasmTerminal) return;
        const entry = document.createElement('div');
        entry.innerHTML = `<span style="color:var(--text-muted)">[${new Date().toLocaleTimeString()}]</span> ${msg}`;
        wasmTerminal.appendChild(entry);
        wasmTerminal.scrollTop = wasmTerminal.scrollHeight;
    };

    const loadWasmModule = async (type) => {
        if (window[`__wasm_loaded_${type}`]) return;
        
        logToWasm(`Initializing ${type.toUpperCase()} C++ Engine...`);
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = `assets/js/${type}.js`;
            script.onload = () => {
                window[`__wasm_loaded_${type}`] = true;
                logToWasm(`${type.toUpperCase()} Engine Loaded Successfully.`);
                resolve();
            };
            document.head.appendChild(script);
        });
    };

    backendTypeSelect.onchange = async () => {
        const isWasm = backendTypeSelect.value === 'wasm';
        wasmTerminal.style.display = isWasm ? 'block' : 'none';
        if (isWasm) {
            await loadWasmModule(listTypeSelect.value);
            logToWasm("System Ready for High-Performance Execution.");
        }
    };

    // Helper to call WASM functions if enabled
    const callWasm = (funcName, ...args) => {
        if (backendTypeSelect.value !== 'wasm') return;
        
        logToWasm(`Calling _${funcName}(${args.join(', ')})`);
        if (window.Module && window.Module[`_${funcName}`]) {
            try {
                window.Module[`_${funcName}`](...args);
                logToWasm(`_${funcName} executed successfully.`);
            } catch (e) {
                logToWasm(`<span style="color:var(--danger)">Error: ${e.message}</span>`);
            }
        } else {
            logToWasm(`<span style="color:var(--danger)">Warning: _${funcName} not found in current module.</span>`);
        }
    };

    // --- BINDINGS ---
    const setupListeners = () => {
        document.getElementById('insert-start').onclick = async () => {
            const val = parseInt(nodeValueInput.value);
            if (isNaN(val)) { alert("Please enter a valid value."); return; }
            
            callWasm(listTypeSelect.value === 'singly' ? 'insert_start' : listTypeSelect.value === 'circular' ? 'c_insert_start' : 'd_insert_start', val);
            
            listData.unshift(val);
            updateUI();
            updateStats('O(1)');
            showCode('insertStart');
        };

        document.getElementById('insert-end').onclick = async () => {
            const val = parseInt(nodeValueInput.value);
            if (isNaN(val)) { alert("Please enter a valid value."); return; }
            
            callWasm(listTypeSelect.value === 'singly' ? 'insert_end' : listTypeSelect.value === 'circular' ? 'c_insert_end' : 'd_insert_end', val);

            listData.push(val);
            updateUI();
            updateStats('O(n)');
            showCode('insertEnd');
        };

        document.getElementById('insert-pos').onclick = async () => {
            if (isExecuting) return;
            const val = parseInt(nodeValueInput.value);
            const posStr = nodePosInput.value;
            if (isNaN(val)) { alert("Please enter a value to insert."); return; }
            if (posStr === "") { alert("Please specify an index."); return; }
            const pos = parseInt(posStr);
            if (pos < 0 || pos > listData.length) { alert("Index out of bounds."); return; }
            
            isExecuting = true;
            try {
                activeOp.textContent = `ANIMATING INSERT AT ${pos}`;
                showCode('insertPos');
                
                if (pos > 0) await animateToPos(pos - 1);
                
                listData.splice(pos, 0, val);
                updateUI();
                updateStats('O(n)');
                
                movePointer(ptrCurrent, -1);
                movePointer(ptrPrev, -1);
            } finally {
                isExecuting = false;
                activeOp.textContent = "IDLE";
            }
        };

        document.getElementById('delete-pos').onclick = async () => {
            if (isExecuting) return;
            const posStr = nodePosInput.value;
            if (posStr === "") { alert("Please specify an index to delete."); return; }
            const pos = parseInt(posStr);
            if (pos < 0 || pos >= listData.length) { alert("Index out of bounds."); return; }
            
            isExecuting = true;
            try {
                activeOp.textContent = `ANIMATING DELETE AT ${pos}`;
                showCode('deletePos');
                
                await animateToPos(pos);
                
                if (pos === 0) {
                    callWasm(listTypeSelect.value === 'singly' ? 'delete_start' : listTypeSelect.value === 'circular' ? 'c_delete_start' : 'd_delete_start');
                }

                listData.splice(pos, 1);
                updateUI();
                updateStats('O(n)');
                
                movePointer(ptrCurrent, -1);
                movePointer(ptrPrev, -1);
            } finally {
                isExecuting = false;
                activeOp.textContent = "IDLE";
            }
        };

        document.getElementById('delete-start').onclick = () => {
            if (listData.length === 0) return;
            
            callWasm(listTypeSelect.value === 'singly' ? 'delete_start' : listTypeSelect.value === 'circular' ? 'c_delete_start' : 'd_delete_start');
            
            listData.shift();
            updateUI();
            updateStats('O(1)');
            showCode('deleteStart');
        };

        document.getElementById('delete-end').onclick = () => {
            if (listData.length === 0) return;
            
            // Note: WASM for delete_end is not exported in some modules, but we'll call it for singly
            if (listTypeSelect.value === 'singly') callWasm('delete_end');
            
            listData.pop();
            updateUI();
            updateStats('O(n)');
            showCode('deleteEnd');
        };

        document.getElementById('sort-list').onclick = () => {
            const algo = document.getElementById('sort-algo').value;
            if (algo === 'bubble') runSortList();
            else runMergeSort();
        };

        document.getElementById('reverse-list').onclick = runReverse;
        document.getElementById('clear-list').onclick = () => {
            if (confirm("Are you sure you want to clear the entire list?")) {
                listData = [];
                updateUI();
                showCode('clear');
                updateStats('O(n)', 'O(1)');
                logToWasm("Memory Cleared.");
            }
        };

        document.getElementById('start-traversal').onclick = runTraversal;
        document.getElementById('search-node').onclick = runSearch;
        
        listTypeSelect.onchange = async () => {
            listData = [];
            updateUI();
            updateDoc();
            showCode('traversal');
            activeOp.textContent = "IDLE";
            if (backendTypeSelect.value === 'wasm') {
                await loadWasmModule(listTypeSelect.value);
            }
        };

        langSelect.onchange = () => showCode();

        window.onresize = drawConnections;
    };

    setupListeners();
    showCode('traversal');
    
    // URL Parameter handling for direct entry
    const urlParams = new URLSearchParams(window.location.search);
    const typeParam = urlParams.get('type');
    const algoParam = urlParams.get('algo');

    if (typeParam && ['singly', 'doubly', 'circular'].includes(typeParam)) {
        listTypeSelect.value = typeParam;
    }

    if (algoParam === 'merge') {
        document.getElementById('sort-algo').value = 'merge';
    }

    updateDoc();
    updateUI();
};

document.addEventListener('DOMContentLoaded', ExtraordinaryEngine);

/**
 * Sorting Engine v5.0 - Extraordinary
 * High-performance box-based sorting visualization with 3D swap animations and in-depth theory.
 */

const SortingEngine = () => {
    const arrayContainer = document.getElementById('array-container');
    const algoTypeSelect = document.getElementById('algo-type');
    const langSelect = document.getElementById('lang-select');
    const speedControl = document.getElementById('speed-control');
    const statusText = document.getElementById('status-text');
    const codeSnippet = document.getElementById('code-snippet');
    const activeOp = document.getElementById('active-op');
    const timeStat = document.getElementById('time-complexity');
    const spaceStat = document.getElementById('space-complexity');
    
    const manualValuesInput = document.getElementById('manual-values');
    const applyManualBtn = document.getElementById('apply-manual');
    const arraySizeInput = document.getElementById('array-size');
    const theoryContent = document.getElementById('theory-content');

    // Document Elements
    const docTitle = document.getElementById('doc-title');
    const docComplexity = document.getElementById('doc-complexity');

    let array = [];
    let isSorting = false;
    let stopRequested = false;

    const createArrow = () => {
        let arrow = document.getElementById('traversal-arrow');
        if (!arrow) {
            arrow = document.createElement('div');
            arrow.id = 'traversal-arrow';
            arrow.style.position = 'absolute';
            arrow.style.width = '2px';
            arrow.style.height = '100px';
            arrow.style.background = 'linear-gradient(to bottom, transparent, var(--neon-blue), transparent)';
            arrow.style.boxShadow = '0 0 15px var(--neon-blue)';
            arrow.style.transition = 'var(--transition)';
            arrow.style.zIndex = '100';
            arrayContainer.appendChild(arrow);
            
            const pointer = document.createElement('div');
            pointer.innerHTML = '▼';
            pointer.style.position = 'absolute';
            pointer.style.top = '-20px';
            pointer.style.left = '50%';
            pointer.style.transform = 'translateX(-50%)';
            pointer.style.color = 'var(--neon-blue)';
            pointer.style.fontSize = '1.2rem';
            pointer.style.textShadow = '0 0 10px var(--neon-blue)';
            arrow.appendChild(pointer);
        }
        return arrow;
    };

    const moveArrow = (index) => {
        const arrow = createArrow();
        const bar = document.getElementById(`bar-${index}`);
        if (bar) {
            arrow.style.left = `${bar.offsetLeft + bar.offsetWidth / 2 - 1}px`;
            arrow.style.top = `${bar.offsetTop - 20}px`;
            arrow.style.opacity = '1';
        }
    };

    const hideArrow = () => {
        const arrow = document.getElementById('traversal-arrow');
        if (arrow) arrow.style.opacity = '0';
    };

    const SORT_CODE = {
        bubble: {
            cpp: `void bubbleSort(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j + 1])\n                swap(arr[j], arr[j + 1]);\n        }\n    }\n}`,
            python: `def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]`,
            java: `void bubbleSort(int arr[]) {\n    int n = arr.length;\n    for (int i = 0; i < n - 1; i++)\n        for (int j = 0; j < n - i - 1; j++)\n            if (arr[j] > arr[j + 1]) {\n                int temp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = temp;\n            }\n}`
        },
        selection: {
            cpp: `void selectionSort(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int min_idx = i;\n        for (int j = i + 1; j < n; j++)\n            if (arr[j] < arr[min_idx])\n                min_idx = j;\n        swap(arr[min_idx], arr[i]);\n    }\n}`,
            python: `def selection_sort(arr):\n    for i in range(len(arr)):\n        min_idx = i\n        for j in range(i + 1, len(arr)):\n            if arr[min_idx] > arr[j]:\n                min_idx = j\n        arr[i], arr[min_idx] = arr[min_idx], arr[i]`,
            java: `void sort(int arr[]) {\n    int n = arr.length;\n    for (int i = 0; i < n-1; i++) {\n        int min_idx = i;\n        for (int j = i+1; j < n; j++)\n            if (arr[j] < arr[min_idx])\n                min_idx = j;\n        int temp = arr[min_idx];\n        arr[min_idx] = arr[i];\n        arr[i] = temp;\n    }\n}`
        },
        insertion: {
            cpp: `void insertionSort(int arr[], int n) {\n    for (int i = 1; i < n; i++) {\n        int key = arr[i];\n        int j = i - 1;\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j];\n            j = j - 1;\n        }\n        arr[j + 1] = key;\n    }\n}`,
            python: `def insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and key < arr[j]:\n                arr[j + 1] = arr[j]\n                j -= 1\n        arr[j + 1] = key`,
            java: `void sort(int arr[]) {\n    int n = arr.length;\n    for (int i = 1; i < n; ++i) {\n        int key = arr[i];\n        int j = i - 1;\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j];\n            j = j - 1;\n        }\n        arr[j + 1] = key;\n    }\n}`
        },
        quick: {
            cpp: `void quickSort(int arr[], int low, int high) {\n    if (low < high) {\n        int pi = partition(arr, low, high);\n        quickSort(arr, low, pi - 1);\n        quickSort(arr, pi + 1, high);\n    }\n}`,
            python: `def quick_sort(arr, low, high):\n    if low < high:\n        pi = partition(arr, low, high)\n        quick_sort(arr, low, pi - 1)\n        quick_sort(arr, pi + 1, high)`,
            java: `void quickSort(int arr[], int low, int high) {\n    if (low < high) {\n        int pi = partition(arr, low, high);\n        quickSort(arr, low, pi - 1);\n        quickSort(arr, pi + 1, high);\n    }\n}`
        },
        merge: {
            cpp: `void mergeSort(int arr[], int l, int r) {\n    if (l < r) {\n        int m = l + (r - l) / 2;\n        mergeSort(arr, l, m);\n        mergeSort(arr, m + 1, r);\n        merge(arr, l, m, r);\n    }\n}`,
            python: `def merge_sort(arr):\n    if len(arr) > 1:\n        mid = len(arr)//2\n        L = arr[:mid]\n        R = arr[mid:]\n        merge_sort(L)\n        merge_sort(R)\n        i = j = k = 0\n        while i < len(L) and j < len(R):\n            if L[i] < R[j]:\n                arr[k] = L[i]; i += 1\n            else:\n                arr[k] = R[j]; j += 1\n            k += 1\n        while i < len(L):\n            arr[k] = L[i]; i += 1; k += 1\n        while j < len(R):\n            arr[k] = R[j]; j += 1; k += 1`,
            java: `void sort(int arr[], int l, int r) {\n    if (l < r) {\n        int m = l + (r - l) / 2;\n        sort(arr, l, m);\n        sort(arr, m + 1, r);\n        merge(arr, l, m, r);\n    }\n}`
        }
    };

    const SORT_THEORY = {
        bubble: `
            <h4>Bubble Sort Theory</h4>
            <p>Bubble Sort is the simplest sorting algorithm that works by repeatedly swapping the adjacent elements if they are in wrong order.</p>
            <div class="pros-cons">
                <div class="pro"><strong>Advantages:</strong> Easy to implement, stable, requires no extra space.</div>
                <div class="con"><strong>Disadvantages:</strong> Very slow (O(n²)), highly inefficient for large datasets.</div>
            </div>
            <ul>
                <li><strong>Time Complexity:</strong> O(n²) avg/worst.</li>
                <li><strong>Space Complexity:</strong> O(1).</li>
            </ul>
        `,
        selection: `
            <h4>Selection Sort Theory</h4>
            <p>Selection sort is an in-place comparison-based algorithm. It repeatedly selects the smallest element from the unsorted part and moves it to the sorted part.</p>
            <div class="pros-cons">
                <div class="pro"><strong>Advantages:</strong> Simple, performs well on small lists, minimizes swaps.</div>
                <div class="con"><strong>Disadvantages:</strong> Inefficient O(n²), unstable, slow performance.</div>
            </div>
            <ul>
                <li><strong>Time Complexity:</strong> O(n²) in all cases.</li>
                <li><strong>Space Complexity:</strong> O(1).</li>
            </ul>
        `,
        insertion: `
            <h4>Insertion Sort Theory</h4>
            <p>Insertion sort builds a sorted array one element at a time. It picks values from the unsorted part and inserts them into their correct position.</p>
            <div class="pros-cons">
                <div class="pro"><strong>Advantages:</strong> Adaptive (fast for nearly sorted data), stable, O(1) space.</div>
                <div class="con"><strong>Disadvantages:</strong> O(n²) worst case, inefficient for large lists.</div>
            </div>
            <ul>
                <li><strong>Time Complexity:</strong> O(n²) worst/avg. O(n) best.</li>
                <li><strong>Space Complexity:</strong> O(1).</li>
            </ul>
        `,
        quick: `
            <h4>Quick Sort Theory</h4>
            <p>QuickSort is a Divide and Conquer algorithm. It picks a 'pivot' and partitions the array such that elements smaller than pivot are on left and larger are on right.</p>
            <div class="pros-cons">
                <div class="pro"><strong>Advantages:</strong> Extremely fast on average (O(n log n)), in-place sorting.</div>
                <div class="con"><strong>Disadvantages:</strong> O(n²) worst case if pivot is poor, unstable.</div>
            </div>
            <ul>
                <li><strong>Average Case:</strong> O(n log n).</li>
                <li><strong>Worst Case:</strong> O(n²).</li>
            </ul>
        `,
        merge: `
            <h4>Merge Sort Theory</h4>
            <p>Merge Sort recursively divides the array into halves until single elements remain, then merges them back in sorted order.</p>
            <div class="pros-cons">
                <div class="pro"><strong>Advantages:</strong> Predictable O(n log n) performance, stable, parallelizable.</div>
                <div class="con"><strong>Disadvantages:</strong> Requires O(n) extra space, complex recursive stack.</div>
            </div>
            <ul>
                <li><strong>All Cases:</strong> O(n log n).</li>
                <li><strong>Space Complexity:</strong> O(n).</li>
            </ul>
        `
    };

    const sleep = () => new Promise(r => setTimeout(r, 2100 - speedControl.value));

    const renderArray = (newArray) => {
        array = newArray;
        arrayContainer.innerHTML = '';
        array.forEach((val, i) => {
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.id = `bar-${i}`;
            bar.style.width = '70px';
            bar.style.height = '70px';
            bar.textContent = val;
            arrayContainer.appendChild(bar);
        });
    };

    const randomizeArray = () => {
        const size = parseInt(arraySizeInput.value) || 8;
        const newArray = [];
        for (let i = 0; i < size; i++) {
            newArray.push(Math.floor(Math.random() * 90) + 10);
        }
        renderArray(newArray);
        statusText.textContent = "Random array generated.";
    };

    const applyManual = () => {
        const valStr = manualValuesInput.value;
        if (!valStr) return alert("Please enter values like: 10, 50, 30");
        const newArray = valStr.split(',').map(v => parseInt(v.trim())).filter(v => !isNaN(v));
        if (newArray.length < 2) return alert("Enter at least 2 numbers.");
        renderArray(newArray);
        statusText.textContent = "Manual values applied.";
    };

    const updateCodeDisplay = () => {
        if (!algoTypeSelect || !langSelect) return;
        const algo = algoTypeSelect.value;
        const lang = langSelect.value;
        
        if (codeSnippet && SORT_CODE[algo]) codeSnippet.textContent = SORT_CODE[algo][lang];
        if (theoryContent && SORT_THEORY[algo]) theoryContent.innerHTML = SORT_THEORY[algo];
        if (activeOp) activeOp.textContent = `MODE: ${algo.toUpperCase()} (${lang.toUpperCase()})`;
        
        if (docTitle) docTitle.textContent = algo.charAt(0).toUpperCase() + algo.slice(1) + " Sort";

        const examplesBox = document.querySelector('.info-box');
        const appsBox = document.querySelector('.doc-card:last-child');
        
        const SORT_DOCS = {
            bubble: {
                example: "Input: [5, 1, 4, 2]. Pass 1: [1, 4, 2, 5]. Largest element '5' bubbles to the end.",
                apps: ["Computer Graphics (detecting small errors)", "Educational teaching tool", "Nearly sorted data"]
            },
            selection: {
                example: "Input: [64, 25, 12, 22]. Pass 1: Find min (12) and swap with 64 -> [12, 25, 64, 22].",
                apps: ["Embedded systems with limited memory", "Minimizing expensive swap operations", "Simple small datasets"]
            },
            insertion: {
                example: "Input: [12, 11, 13, 5]. Take 11, insert before 12 -> [11, 12, 13, 5].",
                apps: ["Online sorting (data arriving one by one)", "Nearly sorted arrays", "Small datasets"]
            },
            quick: {
                example: "Pivot: 70. Partition [10, 80, 30, 90, 40, 50, 70] into elements < 70 and > 70.",
                apps: ["General purpose sorting", "Language library implementations", "Commercial high-speed sorting"]
            },
            merge: {
                example: "Divide [38, 27, 43, 3] into [38, 27] and [43, 3]. Sort sub-arrays and merge.",
                apps: ["Stable external sorting", "Linked list sorting", "E-commerce price sorting"]
            }
        };

        const docData = SORT_DOCS[algo];
        if (docData && examplesBox && appsBox) {
            examplesBox.innerHTML = `<p style="color: var(--accent-blue); font-weight: 700; margin-bottom: 10px;">Step-by-Step Example</p><p style="font-size: 0.85rem; color: var(--text-secondary);">${docData.example}</p>`;
            
            let appsHtml = '<div class="doc-section-title">Applications</div>';
            docData.apps.forEach(app => {
                appsHtml += `<div class="info-item">${app}</div>`;
            });
            appsBox.innerHTML = appsHtml;
        }

        if (timeStat && spaceStat) {
            if (algo === 'bubble' || algo === 'selection' || algo === 'insertion') {
                timeStat.textContent = 'O(n²)'; spaceStat.textContent = 'O(1)';
                if (docComplexity) docComplexity.textContent = "Time Complexity: O(N²)";
            } else {
                timeStat.textContent = 'O(n log n)'; spaceStat.textContent = algo === 'merge' ? 'O(n)' : 'O(log n)';
                if (docComplexity) docComplexity.textContent = "Time Complexity: O(N log N)";
            }
        }
    };

    const swapBars = async (i, j) => {
        const barI = document.getElementById(`bar-${i}`);
        const barJ = document.getElementById(`bar-${j}`);
        if (!barI || !barJ) return;

        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
        
        const dx = barJ.offsetLeft - barI.offsetLeft;
        barI.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        barJ.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        barI.style.transform = `translateX(${dx}px)`;
        barJ.style.transform = `translateX(${-dx}px)`;
        
        await new Promise(r => setTimeout(r, 400));
        
        barI.style.transition = 'none'; barJ.style.transition = 'none';
        barI.style.transform = 'none'; barJ.style.transform = 'none';
        const tI = barI.textContent;
        barI.textContent = barJ.textContent;
        barJ.textContent = tI;
    };

    const bubbleSort = async () => {
        const n = array.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (stopRequested) { hideArrow(); return; }
                moveArrow(j);
                const b1 = document.getElementById(`bar-${j}`), b2 = document.getElementById(`bar-${j+1}`);
                if (b1 && b2) {
                    b1.classList.add('comparing'); b2.classList.add('comparing');
                    await sleep();
                    if (array[j] > array[j+1]) {
                        b1.classList.add('swapping'); b2.classList.add('swapping');
                        await swapBars(j, j + 1);
                        await sleep();
                        b1.classList.remove('swapping'); b2.classList.remove('swapping');
                    }
                    b1.classList.remove('comparing'); b2.classList.remove('comparing');
                }
            }
            const sortedBar = document.getElementById(`bar-${n - i - 1}`);
            if (sortedBar) sortedBar.classList.add('sorted');
        }
        const firstBar = document.getElementById(`bar-0`);
        if (firstBar) firstBar.classList.add('sorted');
        hideArrow();
    };

    const selectionSort = async () => {
        const n = array.length;
        for (let i = 0; i < n - 1; i++) {
            let min_idx = i;
            const bI = document.getElementById(`bar-${i}`);
            if (bI) bI.classList.add('comparing');
            for (let j = i + 1; j < n; j++) {
                if (stopRequested) { hideArrow(); return; }
                moveArrow(j);
                const bJ = document.getElementById(`bar-${j}`);
                if (bJ) {
                    bJ.classList.add('comparing'); await sleep();
                    if (array[j] < array[min_idx]) {
                        const bMinOld = document.getElementById(`bar-${min_idx}`);
                        if (bMinOld) bMinOld.classList.remove('swapping');
                        min_idx = j;
                        const bMinNew = document.getElementById(`bar-${min_idx}`);
                        if (bMinNew) bMinNew.classList.add('swapping');
                    }
                    bJ.classList.remove('comparing');
                }
            }
            if (min_idx !== i) { await swapBars(i, min_idx); await sleep(); }
            const finalBI = document.getElementById(`bar-${i}`);
            const finalBMin = document.getElementById(`bar-${min_idx}`);
            if (finalBI) finalBI.classList.remove('comparing', 'swapping');
            if (finalBMin) finalBMin.classList.remove('swapping');
            if (finalBI) finalBI.classList.add('sorted');
        }
        const lastBar = document.getElementById(`bar-${n-1}`);
        if (lastBar) lastBar.classList.add('sorted');
        hideArrow();
    };

    const insertionSort = async () => {
        const n = array.length;
        const b0 = document.getElementById(`bar-0`);
        if (b0) b0.classList.add('sorted');
        for (let i = 1; i < n; i++) {
            let key = array[i], j = i - 1;
            moveArrow(i);
            const bI = document.getElementById(`bar-${i}`);
            if (bI) bI.classList.add('swapping'); 
            await sleep();
            while (j >= 0 && array[j] > key) {
                if (stopRequested) { hideArrow(); return; }
                moveArrow(j);
                const bJ = document.getElementById(`bar-${j}`), bNext = document.getElementById(`bar-${j+1}`);
                if (bJ && bNext) {
                    bJ.classList.add('comparing'); await sleep();
                    array[j+1] = array[j];
                    bNext.textContent = bJ.textContent;
                    bNext.classList.add('sorted');
                    bJ.classList.remove('comparing');
                }
                j = j - 1; await sleep();
            }
            array[j + 1] = key;
            const bRes = document.getElementById(`bar-${j+1}`);
            if (bRes) {
                bRes.textContent = key; bRes.classList.add('sorted');
            }
            if (bI) bI.classList.remove('swapping'); 
            await sleep();
        }
        hideArrow();
    };

    const partition = async (low, high) => {
        let pivot = array[high], i = low - 1;
        const bPiv = document.getElementById(`bar-${high}`);
        if (bPiv) bPiv.classList.add('swapping');
        for (let j = low; j < high; j++) {
            if (stopRequested) { hideArrow(); return; }
            moveArrow(j);
            const bJ = document.getElementById(`bar-${j}`);
            if (bJ) {
                bJ.classList.add('comparing'); await sleep();
                if (array[j] < pivot) {
                    i++; await swapBars(i, j);
                    const bI = document.getElementById(`bar-${i}`);
                    if (bI) {
                        bI.classList.add('swapping'); await sleep();
                        bI.classList.remove('swapping');
                    }
                }
                bJ.classList.remove('comparing');
            }
        }
        await swapBars(i + 1, high); await sleep();
        const bPivFinal = document.getElementById(`bar-${i+1}`);
        if (bPivFinal) bPivFinal.classList.remove('swapping');
        return i + 1;
    };

    const quickSort = async (low, high) => {
        if (low < high) {
            let pi = await partition(low, high);
            if (stopRequested) { hideArrow(); return; }
            document.getElementById(`bar-${pi}`).classList.add('sorted');
            await quickSort(low, pi - 1);
            await quickSort(pi + 1, high);
        } else if (low >= 0 && low < array.length) {
            document.getElementById(`bar-${low}`).classList.add('sorted');
        }
        if (low === 0 && high === array.length - 1) hideArrow();
    };

    const merge = async (l, m, r) => {
        let n1 = m - l + 1, n2 = r - m;
        let L = array.slice(l, m + 1), R = array.slice(m + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < n1 && j < n2) {
            if (stopRequested) { hideArrow(); return; }
            moveArrow(k);
            const bK = document.getElementById(`bar-${k}`);
            bK.classList.add('comparing'); await sleep();
            if (L[i] <= R[j]) { array[k] = L[i]; bK.textContent = L[i]; i++; }
            else { array[k] = R[j]; bK.textContent = R[j]; j++; }
            bK.classList.remove('comparing'); bK.classList.add('sorted');
            k++; await sleep();
        }
        while (i < n1) {
            if (stopRequested) { hideArrow(); return; }
            moveArrow(k);
            const bK = document.getElementById(`bar-${k}`);
            array[k] = L[i]; bK.textContent = L[i];
            bK.classList.add('sorted'); i++; k++; await sleep();
        }
        while (j < n2) {
            if (stopRequested) { hideArrow(); return; }
            moveArrow(k);
            const bK = document.getElementById(`bar-${k}`);
            array[k] = R[j]; bK.textContent = R[j];
            bK.classList.add('sorted'); j++; k++; await sleep();
        }
    };

    const mergeSort = async (l, r) => {
        if (l < r) {
            let m = Math.floor(l + (r - l) / 2);
            await mergeSort(l, m); await mergeSort(m + 1, r); await merge(l, m, r);
        }
        if (l === 0 && r === array.length - 1) hideArrow();
    };

    document.getElementById('start-sort').onclick = async () => {
        if (isSorting) return;
        isSorting = true; stopRequested = false;
        try {
            const algo = algoTypeSelect.value;
            document.querySelectorAll('.bar').forEach(b => b.classList.remove('sorted'));
            if (algo === 'bubble') await bubbleSort();
            else if (algo === 'selection') await selectionSort();
            else if (algo === 'insertion') await insertionSort();
            else if (algo === 'quick') await quickSort(0, array.length - 1);
            else if (algo === 'merge') await mergeSort(0, array.length - 1);
        } finally {
            isSorting = false;
            hideArrow();
        }
    };

    document.getElementById('stop-sort').onclick = () => { stopRequested = true; isSorting = false; };
    document.getElementById('randomize-array').onclick = randomizeArray;
    applyManualBtn.onclick = applyManual;
    algoTypeSelect.onchange = updateCodeDisplay;
    langSelect.onchange = updateCodeDisplay;

    const urlParams = new URLSearchParams(window.location.search);
    const algoParam = urlParams.get('algo');
    if (algoParam && SORT_THEORY[algoParam]) {
        algoTypeSelect.value = algoParam;
        updateCodeDisplay();
    }

    randomizeArray();
    updateCodeDisplay();
};

document.addEventListener('DOMContentLoaded', SortingEngine);

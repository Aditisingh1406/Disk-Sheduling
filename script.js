function parseInput() {
  const head = parseInt(document.getElementById('headInput').value);
  const queue = document.getElementById('queueInput').value
    .split(',')
    .map(Number)
    .filter(n => !isNaN(n));
  return { head, queue };
}

function runAll() {
  const { head, queue } = parseInput();
  if (isNaN(head) || queue.length === 0) {
    alert("Please enter valid input values.");
    return;
  }

  const algos = {
    FCFS: calculateFCFS,
    SSTF: calculateSSTF,
    SCAN: calculateSCAN,
    LOOK: calculateLOOK,
    'C-SCAN': calculateCSCAN,
    'C-LOOK': calculateCLOOK
  };

  const output = document.getElementById('outputContainer');
  output.innerHTML = '';

  for (const [name, algo] of Object.entries(algos)) {
    const result = algo(head, [...queue]);
    output.appendChild(renderOutput(name, result));
  }
}

function calculateFCFS(head, queue) {
  const sequence = [head, ...queue];
  let totalSeek = 0;
  const seekSteps = [];

  for (let i = 0; i < sequence.length - 1; i++) {
    const from = sequence[i];
    const to = sequence[i + 1];
    const seek = Math.abs(to - from);
    seekSteps.push({ from, to, seek });
    totalSeek += seek;
  }

  return { sequence, seekSteps, totalSeek };
}

function calculateSSTF(head, queue) {
  const sequence = [head];
  const seekSteps = [];
  let totalSeek = 0;
  let current = head;

  while (queue.length > 0) {
    let closestIndex = 0;
    let minDistance = Math.abs(queue[0] - current);
    for (let i = 1; i < queue.length; i++) {
      const dist = Math.abs(queue[i] - current);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = i;
      }
    }
    const next = queue.splice(closestIndex, 1)[0];
    seekSteps.push({ from: current, to: next, seek: minDistance });
    sequence.push(next);
    totalSeek += minDistance;
    current = next;
  }

  return { sequence, seekSteps, totalSeek };
}

function calculateSCAN(head, queue) {
  const max = 199;
  const sequence = [head];
  const seekSteps = [];
  let totalSeek = 0;
  queue.push(head);
  queue.sort((a, b) => a - b);
  const headIndex = queue.indexOf(head);

  for (let i = headIndex + 1; i < queue.length; i++) {
    seekSteps.push({ from: sequence.at(-1), to: queue[i], seek: Math.abs(queue[i] - sequence.at(-1)) });
    totalSeek += Math.abs(queue[i] - sequence.at(-1));
    sequence.push(queue[i]);
  }
  if (sequence.at(-1) !== max) {
    seekSteps.push({ from: sequence.at(-1), to: max, seek: Math.abs(max - sequence.at(-1)) });
    totalSeek += Math.abs(max - sequence.at(-1));
    sequence.push(max);
  }
  for (let i = headIndex - 1; i >= 0; i--) {
    seekSteps.push({ from: sequence.at(-1), to: queue[i], seek: Math.abs(queue[i] - sequence.at(-1)) });
    totalSeek += Math.abs(queue[i] - sequence.at(-1));
    sequence.push(queue[i]);
  }

  return { sequence, seekSteps, totalSeek };
}

function calculateLOOK(head, queue) {
  const sequence = [head];
  const seekSteps = [];
  let totalSeek = 0;
  queue.push(head);
  queue.sort((a, b) => a - b);
  const headIndex = queue.indexOf(head);

  for (let i = headIndex + 1; i < queue.length; i++) {
    seekSteps.push({ from: sequence.at(-1), to: queue[i], seek: Math.abs(queue[i] - sequence.at(-1)) });
    totalSeek += Math.abs(queue[i] - sequence.at(-1));
    sequence.push(queue[i]);
  }

  for (let i = headIndex - 1; i >= 0; i--) {
    seekSteps.push({ from: sequence.at(-1), to: queue[i], seek: Math.abs(queue[i] - sequence.at(-1)) });
    totalSeek += Math.abs(queue[i] - sequence.at(-1));
    sequence.push(queue[i]);
  }

  return { sequence, seekSteps, totalSeek };
}

function calculateCSCAN(head, queue) {
  const max = 199;
  const sequence = [head];
  const seekSteps = [];
  let totalSeek = 0;
  queue.push(head);
  queue.sort((a, b) => a - b);
  const headIndex = queue.indexOf(head);

  for (let i = headIndex + 1; i < queue.length; i++) {
    seekSteps.push({ from: sequence.at(-1), to: queue[i], seek: Math.abs(queue[i] - sequence.at(-1)) });
    totalSeek += Math.abs(queue[i] - sequence.at(-1));
    sequence.push(queue[i]);
  }

  if (sequence.at(-1) !== max) {
    seekSteps.push({ from: sequence.at(-1), to: max, seek: Math.abs(max - sequence.at(-1)) });
    totalSeek += Math.abs(max - sequence.at(-1));
    sequence.push(max);
  }

  seekSteps.push({ from: max, to: 0, seek: max });
  totalSeek += max;
  sequence.push(0);

  for (let i = 0; i < headIndex; i++) {
    seekSteps.push({ from: sequence.at(-1), to: queue[i], seek: Math.abs(queue[i] - sequence.at(-1)) });
    totalSeek += Math.abs(queue[i] - sequence.at(-1));
    sequence.push(queue[i]);
  }

  return { sequence, seekSteps, totalSeek };
}

function calculateCLOOK(head, queue) {
  const sequence = [head];
  const seekSteps = [];
  let totalSeek = 0;
  queue.push(head);
  queue.sort((a, b) => a - b);
  const headIndex = queue.indexOf(head);

  for (let i = headIndex + 1; i < queue.length; i++) {
    seekSteps.push({ from: sequence.at(-1), to: queue[i], seek: Math.abs(queue[i] - sequence.at(-1)) });
    totalSeek += Math.abs(queue[i] - sequence.at(-1));
    sequence.push(queue[i]);
  }

  for (let i = 0; i < headIndex; i++) {
    seekSteps.push({ from: sequence.at(-1), to: queue[i], seek: Math.abs(queue[i] - sequence.at(-1)) });
    totalSeek += Math.abs(queue[i] - sequence.at(-1));
    sequence.push(queue[i]);
  }

  return { sequence, seekSteps, totalSeek };
}

function renderOutput(algoName, { sequence, seekSteps, totalSeek }) {
  const container = document.createElement('div');
  container.className = 'result-block';

  const title = document.createElement('h2');
  title.textContent = algoName;
  container.appendChild(title);

  const seqBox = document.createElement('div');
  seqBox.className = 'sequence-box';
  seqBox.textContent = 'Head Movement Sequence:\n' + sequence.join(' → ');
  container.appendChild(seqBox);

  const tableDiv = document.createElement('div');
  tableDiv.className = 'seek-table';
  let tableHTML = "<table><tr><th>From → To</th><th>Seek Distance</th></tr>";
  for (const step of seekSteps) {
    tableHTML += `<tr><td>${step.from} → ${step.to}</td><td>${step.seek}</td></tr>`;
  }
  tableHTML += `<tr><td colspan='2'><b>Total Seek Time = ${totalSeek} cylinders</b></td></tr></table>`;
  tableDiv.innerHTML = tableHTML;
  container.appendChild(tableDiv);

  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 250;
  container.appendChild(canvas);
  setTimeout(() => {
    new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: {
        labels: sequence.map((_, i) => `#${i}`),
        datasets: [{
          label: 'Track Position',
          data: sequence,
          borderColor: 'blue',
          backgroundColor: 'red',
          pointRadius: 5,
          tension: 0
        }]
      },
      options: {
        scales: {
          y: { beginAtZero: false }
        }
      }
    });
  }, 100);

  return container;
}

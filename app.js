// Java Learning App - Main Application Logic

// Java syntax highlighter for examples (uses semantic class names, not "keyword")
function highlightJava(code) {
    return code
        .replace(/\b(public|private|protected|static|void|int|double|boolean|String|class|interface|extends|implements|new|return|if|else|for|while|try|catch|finally|throw|throws)\b/g, '<span class="syn-reserved">$1</span>')
        .replace(/\b(true|false|null)\b/g, '<span class="syn-reserved">$1</span>')
        .replace(/"([^"\\]|\\.)*"/g, '<span class="syn-string">$&</span>')
        .replace(/'([^'\\]|\\.)*'/g, '<span class="syn-string">$&</span>')
        .replace(/\/\/.*$/gm, '<span class="syn-comment">$&</span>')
        .replace(/\/\*[\s\S]*?\*\//g, '<span class="syn-comment">$&</span>')
        .replace(/\b(int|double|float|long|short|byte|char|boolean)\b/g, '<span class="syn-type">$1</span>')
        .replace(/\b\d+\.?\d*\b/g, '<span class="syn-number">$&</span>');
}

// Plain code display for solutions - no highlighting to avoid confusion
function formatPlainCode(code) {
    return escapeHtml(code);
}

// Build navigation from content
function buildNavigation() {
    const navMenu = document.getElementById('navMenu');
    const sections = [
        { label: 'Fundamentals', ids: ['introduction', 'variables', 'operators', 'controlFlow', 'arrays', 'methods'] },
        { label: 'Object-Oriented', ids: ['oop', 'inheritance', 'interfaces'] },
        { label: 'Advanced', ids: ['exceptions', 'strings', 'collections', 'generics', 'lambdas', 'io', 'multithreading'] }
    ];

    let html = '';
    sections.forEach(section => {
        html += `<div class="nav-section">${section.label}</div>`;
        section.ids.forEach(id => {
            const topic = JAVA_CONTENT[id];
            if (topic) {
                html += `<a class="nav-item" data-id="${id}">${topic.title}</a>`;
            }
        });
    });
    navMenu.innerHTML = html;
}

// Prepare Java code for execution - ensure it has Main class
function prepareCodeForExecution(code) {
    // If already has public class Main with main method, use as-is
    if (code.includes('public class Main') && code.includes('public static void main')) {
        return code;
    }
    // If has public class X, rename to Main
    if (code.match(/public class \w+/)) {
        return code.replace(/public class \w+/, 'public class Main');
    }
    // Otherwise wrap in Main class
    return `import java.util.*;
import java.util.stream.Collectors;
public class Main {
    public static void main(String[] args) {
        ${code}
    }
}`;
}

// Execute Java code via Piston API
async function executeJava(code, stdin = '') {
    const PISTON_API = 'https://emkc.org/api/v2/piston/execute';
    
    const response = await fetch(PISTON_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            language: 'java',
            version: '*',
            files: [{ name: 'Main.java', content: code }],
            stdin: stdin,
            compile_timeout: 10000,
            run_timeout: 5000
        })
    });

    if (!response.ok) {
        throw new Error('Execution service unavailable. Please check your internet connection.');
    }

    const result = await response.json();
    
    if (result.compile && result.compile.code !== 0) {
        return {
            success: false,
            output: result.compile.stderr || result.compile.stdout || 'Compilation failed',
            isError: true
        };
    }

    const run = result.run || {};
    const hasError = run.code !== 0;
    const output = (run.stderr || '') + (run.stdout || '');
    
    return {
        success: !hasError,
        output: output.trim() || '(no output)',
        isError: hasError
    };
}

// Store editor instances, starter code, and stdin for each exercise
const exerciseEditors = {};
const exerciseStarters = {};
const exerciseStdin = {};

function initExerciseStdin(topicId, exercises) {
    if (!exerciseStdin[topicId]) exerciseStdin[topicId] = {};
    exercises.forEach((ex, i) => {
        exerciseStdin[topicId][i] = ex.stdin || '';
    });
}

// Create CodeMirror editor for exercise (fallback to textarea if CodeMirror unavailable)
function createExerciseEditor(containerId, initialCode, topicId, exerciseIndex) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    const textarea = document.createElement('textarea');
    textarea.value = initialCode;
    textarea.className = 'exercise-textarea';
    textarea.spellcheck = false;
    container.appendChild(textarea);

    let editor = null;
    if (typeof CodeMirror !== 'undefined') {
        try {
            editor = CodeMirror.fromTextArea(textarea, {
                mode: 'text/x-java',
                lineNumbers: true,
                indentUnit: 4,
                tabSize: 4,
                indentWithTabs: false,
                lineWrapping: true,
                viewportMargin: Infinity
            });
            editor.setSize('100%', 220);
        } catch (e) {
            console.warn('CodeMirror failed, using textarea:', e);
        }
    }

    // Store a simple API wrapper for both CodeMirror and textarea
    const editorApi = editor ? {
        getValue: () => editor.getValue(),
        setValue: (v) => editor.setValue(v)
    } : {
        getValue: () => textarea.value,
        setValue: (v) => { textarea.value = v; }
    };

    exerciseEditors[containerId] = editorApi;
    if (!exerciseStarters[topicId]) exerciseStarters[topicId] = {};
    exerciseStarters[topicId][exerciseIndex] = initialCode;
    return editorApi;
}

// Render lesson content
function renderLesson(id) {
    const topic = JAVA_CONTENT[id];
    if (!topic) return;

    // Clear old editor references (DOM was replaced)
    Object.keys(exerciseEditors).forEach(key => delete exerciseEditors[key]);

    const contentArea = document.getElementById('lessonContent');
    let html = `
        <h1>${topic.title}</h1>
        <p class="subtitle">${topic.subtitle}</p>
        ${topic.content}
    `;

    // Add examples
    if (topic.examples && topic.examples.length > 0) {
        html += '<h2>Code Examples</h2>';
        topic.examples.forEach((ex, i) => {
            html += `
                <div class="example-block">
                    <div class="example-label">Example ${i + 1}</div>
                    <div class="code-block">
                        <pre>${highlightJava(escapeHtml(ex.code))}</pre>
                    </div>
                    ${ex.caption ? `<p class="code-caption">${ex.caption}</p>` : ''}
                </div>
            `;
        });
    }

    // Add exercises
    if (topic.exercises && topic.exercises.length > 0) {
        html += '<h2>Exercises</h2>';
        topic.exercises.forEach((ex, i) => {
            const solutionId = `solution-${id}-${i}`;
            const editorId = `editor-${id}-${i}`;
            const outputId = `output-${id}-${i}`;
            html += `
                <div class="exercise-section">
                    <h3>Exercise ${i + 1}</h3>
                    <div class="exercise-question">${ex.question}</div>
                    <div class="exercise-editor-wrapper">
                        <div class="exercise-buttons">
                            <button class="btn-run" data-editor="${editorId}" data-output="${outputId}" data-topic="${id}" data-index="${i}">
                                ▶ Run Code
                            </button>
                            <button class="btn-reset" data-editor="${editorId}" data-topic="${id}" data-index="${i}">
                                ↺ Reset
                            </button>
                        </div>
                        <div id="${editorId}" class="exercise-editor-container"></div>
                        <div class="output-section">
                            <div class="output-label">Output</div>
                            <div id="${outputId}" class="output-display">Run your code to see output here.</div>
                        </div>
                    </div>
                    <button class="toggle-solution" data-target="${solutionId}">
                        <span>Show Solution</span>
                    </button>
                    <div class="solution-content hidden" id="${solutionId}">
                        <h4>Solution</h4>
                        <div class="code-block">
                            <pre>${formatPlainCode(ex.solution)}</pre>
                        </div>
                        <h4>Explanation</h4>
                        <p>${ex.explanation}</p>
                    </div>
                </div>
            `;
        });
    }

    contentArea.innerHTML = html;

    // Initialize CodeMirror editors and stdin for exercises
    if (topic.exercises && topic.exercises.length > 0) {
        initExerciseStdin(id, topic.exercises);
        topic.exercises.forEach((ex, i) => {
            const editorId = `editor-${id}-${i}`;
            const runnableStarter = ex.runnableStarter || prepareCodeForExecution(ex.starter);
            createExerciseEditor(editorId, runnableStarter, id, i);
        });
    }

    // Attach Run button handlers
    contentArea.querySelectorAll('.btn-run').forEach(btn => {
        btn.addEventListener('click', async () => {
            const editorId = btn.dataset.editor;
            const outputId = btn.dataset.output;
            const topicId = btn.dataset.topic;
            const index = parseInt(btn.dataset.index, 10);
            const stdin = exerciseStdin[topicId]?.[index] || '';
            const editor = exerciseEditors[editorId];
            const code = editor ? editor.getValue() : '';

            const outputEl = document.getElementById(outputId);
            outputEl.textContent = 'Running...';
            outputEl.className = 'output-display running';

            try {
                const result = await executeJava(code, stdin);
                outputEl.textContent = result.output;
                outputEl.className = 'output-display ' + (result.isError ? 'error' : 'success');
            } catch (err) {
                outputEl.textContent = 'Error: ' + err.message;
                outputEl.className = 'output-display error';
            }
        });
    });

    // Attach Reset button handlers
    contentArea.querySelectorAll('.btn-reset').forEach(btn => {
        btn.addEventListener('click', () => {
            const editorId = btn.dataset.editor;
            const topicId = btn.dataset.topic;
            const index = parseInt(btn.dataset.index, 10);
            const editor = exerciseEditors[editorId];
            const starter = exerciseStarters[topicId]?.[index];
            if (editor && starter) {
                editor.setValue(starter);
            }
        });
    });

    // Attach solution toggle handlers
    contentArea.querySelectorAll('.toggle-solution').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.target);
            const span = btn.querySelector('span');
            if (target.classList.contains('hidden')) {
                target.classList.remove('hidden');
                span.textContent = 'Hide Solution';
            } else {
                target.classList.add('hidden');
                span.textContent = 'Show Solution';
            }
        });
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize app
function init() {
    buildNavigation();

    const firstId = Object.keys(JAVA_CONTENT)[0];
    document.querySelector(`[data-id="${firstId}"]`).classList.add('active');
    renderLesson(firstId);

    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const id = item.dataset.id;
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            renderLesson(id);
        });
    });
}

document.addEventListener('DOMContentLoaded', init);

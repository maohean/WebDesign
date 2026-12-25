/**
 * JavaScript Controller for Chapter 06: Personal Portfolio Homepage
 * Provides Interactive Learning Tools for Links, Images, Audio, Video & Embeds
 */

document.addEventListener('DOMContentLoaded', () => {
    initLinkInspector();
    initAltTextInspector();
    initMediaStatusHUD();
    initSourceCodeViewer();
    initModalControls();
});

// ============================================================================
// 1. Link Inspector (Toggle Highlight for Internal vs External vs Protocol)
// ============================================================================
function initLinkInspector() {
    const btn = document.getElementById('btn-toggle-links');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const isActive = document.body.classList.toggle('inspect-links');
        btn.classList.toggle('active', isActive);
        btn.innerHTML = isActive 
            ? '🔗 លាក់ការពិនិត្យ Links' 
            : '🔗 ពិនិត្យតំណភ្ជាប់ (Links)';
    });
}

// ============================================================================
// 2. Alt Text Inspector (Show Alt Text Badges over Images)
// ============================================================================
function initAltTextInspector() {
    const btn = document.getElementById('btn-toggle-alt');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const isActive = document.body.classList.toggle('inspect-alt');
        btn.classList.toggle('active', isActive);
        btn.innerHTML = isActive 
            ? '🖼️ លាក់ Alt Text Badges' 
            : '🖼️ ពិនិត្យ Alt Text';

        // Add or remove overlay badges
        const existingBadges = document.querySelectorAll('.alt-badge-overlay');
        if (!isActive) {
            existingBadges.forEach(b => b.remove());
            return;
        }

        const images = document.querySelectorAll('img');
        images.forEach(img => {
            const parent = img.parentElement;
            if (parent) {
                parent.style.position = 'relative';
                const badge = document.createElement('div');
                badge.className = 'alt-badge-overlay';
                const altText = img.getAttribute('alt') || '⚠️ គ្មាន alt attribute (No Alt)';
                const dim = `${img.width}x${img.height}px`;
                badge.textContent = `alt="${altText}" [${dim}]`;
                parent.appendChild(badge);
            }
        });
    });
}

// ============================================================================
// 3. Media Status HUD (Audit Audio, Video, Images and Security)
// ============================================================================
function initMediaStatusHUD() {
    const btn = document.getElementById('btn-media-status');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const imgCount = document.querySelectorAll('img').length;
        const missingAlt = Array.from(document.querySelectorAll('img')).filter(img => !img.hasAttribute('alt')).length;
        const videoCount = document.querySelectorAll('video').length;
        const audioCount = document.querySelectorAll('audio').length;
        const iframeCount = document.querySelectorAll('iframe').length;
        const extLinks = document.querySelectorAll('a[target="_blank"]');
        const insecureLinks = Array.from(extLinks).filter(a => {
            const rel = a.getAttribute('rel') || '';
            return !rel.includes('noopener');
        }).length;

        // Display Toast Notification
        const toast = document.createElement('div');
        toast.className = 'media-toast';
        toast.innerHTML = `
            <strong>📊 របាយការណ៍ Media & Links Audit៖</strong><br>
            • រូបភាពសរុប៖ ${imgCount} (ខ្វះ Alt: ${missingAlt === 0 ? '✅ គ្មាន' : '⚠️ ' + missingAlt})<br>
            • វីដេអូ HTML5៖ ${videoCount} | សំឡេង HTML5៖ ${audioCount}<br>
            • ស្លាក iFrames៖ ${iframeCount} (YouTube & Google Maps)<br>
            • External Links សុវត្ថិភាព៖ ${extLinks.length - insecureLinks}/${extLinks.length} ${insecureLinks === 0 ? '✅ ជាប់ស្តង់ដា rel="noopener"' : '⚠️ ខ្វះ'}
        `;

        document.body.appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 5000);
    });
}

// ============================================================================
// 4. Raw HTML Source Code Viewer & Copy Button
// ============================================================================
function initSourceCodeViewer() {
    const btnSource = document.getElementById('btn-view-source');
    const modalSource = document.getElementById('modal-source');
    const codeContent = document.getElementById('code-content');
    const btnCopy = document.getElementById('btn-copy-code');
    if (!btnSource || !modalSource || !codeContent) return;

    btnSource.addEventListener('click', () => {
        const rawHtml = `<!DOCTYPE html>\n` + document.documentElement.outerHTML;
        codeContent.textContent = rawHtml;
        modalSource.hidden = false;
    });

    if (btnCopy) {
        btnCopy.addEventListener('click', () => {
            navigator.clipboard.writeText(codeContent.textContent).then(() => {
                const originalText = btnCopy.textContent;
                btnCopy.textContent = '✅ បានចម្លងរួចរាល់! (Copied)';
                setTimeout(() => {
                    btnCopy.textContent = originalText;
                }, 2000);
            }).catch(err => {
                console.error('Clipboard copy failed:', err);
            });
        });
    }
}

// ============================================================================
// 5. Modal Controller
// ============================================================================
function initModalControls() {
    const overlays = document.querySelectorAll('.modal-overlay');
    const closeButtons = document.querySelectorAll('.btn-close-modal');

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            overlays.forEach(modal => modal.hidden = true);
        });
    });

    overlays.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.hidden = true;
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            overlays.forEach(modal => modal.hidden = true);
        }
    });
}
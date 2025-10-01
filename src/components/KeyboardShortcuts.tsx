"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function KeyboardShortcuts() {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only trigger shortcuts when not typing in input fields
      if (event.target instanceof HTMLInputElement || 
          event.target instanceof HTMLTextAreaElement ||
          event.target instanceof HTMLSelectElement) {
        return;
      }

      // Ctrl/Cmd + key combinations
      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case '1':
            event.preventDefault();
            router.push('/dashboard');
            break;
          case '2':
            event.preventDefault();
            router.push('/chat');
            break;
          case '3':
            event.preventDefault();
            router.push('/groups');
            break;
          case 'k':
            event.preventDefault();
            // Focus search (if you add a search feature)
            break;
          case '/':
            event.preventDefault();
            // Show keyboard shortcuts help
            break;
        }
      }

      // Escape key
      if (event.key === 'Escape') {
        // Close any open modals or forms
        const modals = document.querySelectorAll('[data-modal]');
        modals.forEach(modal => {
          if (modal instanceof HTMLElement) {
            modal.style.display = 'none';
          }
        });
      }

      // Space bar for quick actions
      if (event.key === ' ' && !event.ctrlKey && !event.metaKey) {
        // Only if not in a form
        if (!event.target || 
            (event.target instanceof HTMLElement && 
             !['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(event.target.tagName))) {
          event.preventDefault();
          // Quick action
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);

  return null; // This component doesn't render anything
}

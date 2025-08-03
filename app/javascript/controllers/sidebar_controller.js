// app/javascript/controllers/sidebar_controller.js
import { Controller } from "@hotwired/stimulus";

// This controller manages the behaviour of the sidebar:
// * highlights the link whose href matches the current path
// * scrolls the active link into view on load
// * toggles visibility of nested lists when their heading is clicked
export default class extends Controller {
  static targets = ["link", "submenu"];

  connect() {
    this.highlightCurrentLink();
  }

  highlightCurrentLink() {
    const currentPath = window.location.pathname;
    this.linkTargets.forEach((el) => {
      if (el.getAttribute("href") === currentPath) {
        el.classList.add("text-sidebar-active", "font-semibold");
        // If the link is inside a submenu, reveal that submenu
        const menu = el.closest("ul[data-sidebar-target]");
        if (menu) menu.classList.remove("hidden");
        // Scroll the link into view inside the sidebar
        el.scrollIntoView({ block: "center" });
      }
    });
  }

  toggleSubmenu(event) {
    // When a top‑level link with children is clicked, prevent navigation
    // and toggle the visibility of its nested submenu.
    const link = event.currentTarget;
    const menuId = link.dataset.toggle;
    const submenu = this.submenuTargets.find((el) => el.id === menuId);
    if (submenu) {
      event.preventDefault();
      submenu.classList.toggle("hidden");
    }
  }
}

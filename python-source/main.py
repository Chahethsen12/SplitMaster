import os
import sys
import customtkinter as ctk
import tkinter as tk

# ==============================================================================
# 1. RESOURCE PATH HELPER (CRITICAL FOR PYINSTALLER)
# ==============================================================================
def resource_path(relative_path):
    """
    Get the absolute path to a resource.
    
    When running as a .py script, this looks in the current folder.
    When running as a compiled .exe, PyInstaller unpacks data to a temp folder
    stored in 'sys._MEIPASS'. This function directs the app to that temp folder.
    """
    try:
        # PyInstaller creates a temp folder and stores path in _MEIPASS
        base_path = sys._MEIPASS
    except Exception:
        # If running as standard python script, use current directory
        base_path = os.path.abspath(".")

    return os.path.join(base_path, relative_path)


# --- Global Configuration ---
ctk.set_appearance_mode("System")
ctk.set_default_color_theme("dark-blue")

class ProSplitterApp(ctk.CTk):
    """
    Main Application class.
    Inherits from ctk.CTk to create the root window.
    """
    def __init__(self):
        super().__init__()

        # ==============================
        # WINDOW SETUP & ICONS
        # ==============================
        self.title("PROMPT SPLITTER // COMMANDER")
        self.geometry("1100x850") 
        
        # --- ICON LOADING LOGIC ---
        # We use resource_path() to ensure the EXE finds the icons inside itself.
        # We wrap in try/except so the app still runs even if icons are missing.
        
        # 1. Define Paths
        icon_ico = resource_path("splitter_icon.ico") # Used for Windows Title Bar
        icon_png = resource_path("splitter_icon.png") # Used for Taskbar / Dock
        
        # 2. Load .ico (Windows specific)
        try:
            self.iconbitmap(icon_ico)
        except Exception:
            pass # Silently fail on Mac/Linux or if file missing
            
        # 3. Load .png (Cross-platform Taskbar icon)
        try:
            # We must use standard tkinter PhotoImage for the taskbar icon
            app_icon = tk.PhotoImage(file=icon_png)
            self.iconphoto(False, app_icon)
        except Exception:
            pass

        # ==============================
        # LAYOUT CONFIGURATION
        # ==============================
        # Column 0: Sidebar (Fixed width) | Column 1: Content (Stretches)
        self.grid_columnconfigure(1, weight=1)
        self.grid_rowconfigure(0, weight=1)

        # ==============================
        # SIDEBAR (Control Panel)
        # ==============================
        self.sidebar = ctk.CTkFrame(self, width=250, corner_radius=0)
        self.sidebar.grid(row=0, column=0, sticky="nsew")
        self.sidebar.grid_rowconfigure(4, weight=1) # Spacer

        # App Logo
        self.logo_label = ctk.CTkLabel(
            self.sidebar, 
            text="SPLIT MASTER", 
            font=ctk.CTkFont(family="Roboto", size=20, weight="bold")
        )
        self.logo_label.grid(row=0, column=0, padx=20, pady=(20, 10))

        # 1. Chunk Limit Input
        self.lbl_limit = ctk.CTkLabel(self.sidebar, text="CHUNK LIMIT (WORDS):", anchor="w")
        self.lbl_limit.grid(row=1, column=0, padx=20, pady=(10, 0), sticky="ew")
        
        self.entry_limit = ctk.CTkEntry(self.sidebar, placeholder_text="2000")
        self.entry_limit.insert(0, "2000")
        self.entry_limit.grid(row=2, column=0, padx=20, pady=(5, 10), sticky="ew")

        # 2. Main Action Button
        self.btn_process = ctk.CTkButton(
            self.sidebar,
            text="EXECUTE SPLIT",
            fg_color="#c0392b", 
            hover_color="#e74c3c",
            font=ctk.CTkFont(size=14, weight="bold"),
            height=40,
            command=self.process_text
        )
        self.btn_process.grid(row=3, column=0, padx=20, pady=10, sticky="ew")

        # 3. Appearance Mode
        self.lbl_mode = ctk.CTkLabel(self.sidebar, text="UI THEME:", anchor="w")
        self.lbl_mode.grid(row=5, column=0, padx=20, pady=(10, 0), sticky="ew")
        
        self.option_mode = ctk.CTkOptionMenu(
            self.sidebar, 
            values=["System", "Dark", "Light"],
            command=self.change_appearance_mode_event
        )
        self.option_mode.grid(row=6, column=0, padx=20, pady=(5, 20), sticky="ew")

        # ==============================
        # MAIN CONTENT AREA
        # ==============================
        self.main_frame = ctk.CTkFrame(self, fg_color="transparent")
        self.main_frame.grid(row=0, column=1, padx=20, pady=20, sticky="nsew")
        
        # Ensure content expands
        self.main_frame.grid_rowconfigure(0, weight=1) 
        self.main_frame.grid_columnconfigure(0, weight=1)

        # Tabview
        self.tabview = ctk.CTkTabview(self.main_frame)
        self.tabview.grid(row=0, column=0, sticky="nsew") 
        self.tabview.add("SOURCE INPUT")
        self.tabview.add("OUTPUT BUTTONS")
        
        # Internal Tab Grids
        self.tabview.tab("SOURCE INPUT").grid_columnconfigure(0, weight=1)
        self.tabview.tab("SOURCE INPUT").grid_rowconfigure(0, weight=1)
        self.tabview.tab("OUTPUT BUTTONS").grid_columnconfigure(0, weight=1)
        self.tabview.tab("OUTPUT BUTTONS").grid_rowconfigure(0, weight=1)

        # --- INPUT TAB ---
        self.input_text = ctk.CTkTextbox(
            self.tabview.tab("SOURCE INPUT"), 
            font=("Consolas", 14),
            undo=True
        )
        self.input_text.grid(row=0, column=0, padx=10, pady=10, sticky="nsew") 

        # --- OUTPUT TAB ---
        self.output_scroll = ctk.CTkScrollableFrame(
            self.tabview.tab("OUTPUT BUTTONS"), 
            label_text="CLICK A PART TO COPY"
        )
        self.output_scroll.grid(row=0, column=0, padx=10, pady=10, sticky="nsew")
        
        # 2-Column Grid for Buttons
        self.output_scroll.grid_columnconfigure(0, weight=1)
        self.output_scroll.grid_columnconfigure(1, weight=1)

        # ==============================
        # STATUS BAR
        # ==============================
        self.status_bar = ctk.CTkLabel(
            self.main_frame, 
            text="SYSTEM READY.", 
            text_color="gray", 
            anchor="w",
            font=("Roboto", 12)
        )
        self.status_bar.grid(row=1, column=0, padx=5, pady=(5, 0), sticky="ew")

    # --- LOGIC METHODS ---

    def change_appearance_mode_event(self, new_appearance_mode: str):
        ctk.set_appearance_mode(new_appearance_mode)

    def process_text(self):
        # 1. Clean UI
        for widget in self.output_scroll.winfo_children():
            widget.destroy()

        # 2. Get Data
        raw_text = self.input_text.get("0.0", "end").strip()
        if not raw_text:
            self.status_bar.configure(text="ERROR: NO INPUT DATA DETECTED.", text_color="#e74c3c")
            return

        try:
            limit = int(self.entry_limit.get())
        except ValueError:
            limit = 2000

        # 3. Process
        chunks = self.smart_split(raw_text, limit)
        
        # 4. Generate Buttons
        row_counter = 0
        col_counter = 0
        
        for i, chunk in enumerate(chunks, 1):
            self.create_button_item(i, len(chunks), chunk, row_counter, col_counter)
            
            # Grid Logic: 2 buttons per row
            col_counter += 1
            if col_counter > 1:
                col_counter = 0
                row_counter += 1

        # 5. Switch Tabs
        self.tabview.set("OUTPUT BUTTONS")
        self.status_bar.configure(
            text=f"SUCCESS: SPLIT INTO {len(chunks)} PARTS.", 
            text_color="green"
        )

    def smart_split(self, text, limit):
        words = text.split()
        chunks = []
        current_chunk = []
        current_count = 0

        for word in words:
            current_chunk.append(word)
            current_count += 1
            
            if current_count >= limit:
                if word.endswith(('.', '!', '?')):
                    chunks.append(" ".join(current_chunk))
                    current_chunk = []
                    current_count = 0
                elif current_count >= limit + (limit * 0.1): 
                     chunks.append(" ".join(current_chunk))
                     current_chunk = []
                     current_count = 0

        if current_chunk:
            chunks.append(" ".join(current_chunk))
            
        return chunks

    def create_button_item(self, index, total, content, r, c):
        copy_payload = f"[START PART {index}/{total}]\n{content}\n[END PART {index}/{total}]"
        btn_text = f"PART {index}"
        
        btn = ctk.CTkButton(
            self.output_scroll,
            text=btn_text,
            height=60,
            font=("Consolas", 16, "bold"),
            fg_color="#34495e",
            hover_color="#2c3e50"
        )
        
        btn.configure(command=lambda: self.on_button_click(copy_payload, btn, index))
        btn.grid(row=r, column=c, padx=10, pady=10, sticky="ew")

    def on_button_click(self, text_to_copy, button_widget, index):
        self.clipboard_clear()
        self.clipboard_append(text_to_copy)
        self.update()

        button_widget.configure(
            fg_color="#27ae60", 
            hover_color="#2ecc71",
            text=f"✓ PART {index} (COPIED)"
        )
        
        self.status_bar.configure(
            text=f"COPIED PART {index} TO CLIPBOARD", 
            text_color="#27ae60"
        )

if __name__ == "__main__":
    app = ProSplitterApp()
    app.mainloop()
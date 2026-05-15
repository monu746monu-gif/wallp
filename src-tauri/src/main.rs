#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::process::Command;

#[tauri::command]
fn set_wallpaper(path: String) {
    let script = format!(
        r#"
        tell application "Finder"
            set desktop picture to POSIX file "{}"
        end tell
        "#,
        path
    );

    Command::new("osascript")
        .arg("-e")
        .arg(script)
        .output()
        .expect("failed to execute process");
}
fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![set_wallpaper])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

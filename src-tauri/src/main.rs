// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod saludo;
fn main() {

    estudiosgestorarchivos_lib::run()
}

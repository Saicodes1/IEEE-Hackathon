from flask import Flask, render_template, request, jsonify, redirect, url_for
import json
import os
from datetime import datetime

app = Flask(__name__)

# Ensure data directory exists
if not os.path.exists('data'):
    os.makedirs('data')

# Initialize files if they don't exist
if not os.path.exists('data/registrations.json'):
    with open('data/registrations.json', 'w') as f:
        json.dump([], f)

if not os.path.exists('data/themes.json'):
    with open('data/themes.json', 'w') as f:
        json.dump({"themes": [], "announced": False}, f)

@app.route('/')
def index():
    # Load themes
    with open('data/themes.json', 'r') as f:
        theme_data = json.load(f)
    return render_template('index.html', themes=theme_data)

@app.route('/register')
def register():
    return render_template('register.html')

@app.route('/admin')
def admin():
    with open('data/themes.json', 'r') as f:
        theme_data = json.load(f)
    return render_template('admin.html', themes=theme_data)

@app.route('/api/register', methods=['POST'])
def api_register():
    data = request.json
    
    # Validate team data
    if not data.get('teamName') or not data.get('members'):
        return jsonify({'success': False, 'error': 'Missing required fields'})
    
    # Load existing registrations
    with open('data/registrations.json', 'r') as f:
        registrations = json.load(f)
    
    # Add new registration
    registration = {
        'id': len(registrations) + 1,
        'teamName': data['teamName'],
        'members': data['members'],
        'timestamp': datetime.now().isoformat()
    }
    
    registrations.append(registration)
    
    # Save registrations
    with open('data/registrations.json', 'w') as f:
        json.dump(registrations, f, indent=2)
    
    return jsonify({'success': True, 'id': registration['id']})

@app.route('/api/themes', methods=['GET'])
def api_get_themes():
    with open('data/themes.json', 'r') as f:
        theme_data = json.load(f)
    return jsonify(theme_data)

@app.route('/api/announce_themes', methods=['POST'])
def api_announce_themes():
    data = request.json
    
    theme_data = {
        'themes': data.get('themes', []),
        'announced': True,
        'announcement_time': datetime.now().isoformat()
    }
    
    with open('data/themes.json', 'w') as f:
        json.dump(theme_data, f, indent=2)
    
    return jsonify({'success': True})

@app.route('/api/registrations')
def api_registrations():
    with open('data/registrations.json', 'r') as f:
        registrations = json.load(f)
    return jsonify(registrations)

if __name__ == '__main__':
    app.run(debug=True)
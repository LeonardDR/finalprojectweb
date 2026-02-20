# Flask Backend Service

This is a lightweight Flask service for supplementary API endpoints and data processing.

## Installation & Setup

1. Ensure Python 3.8+ is installed

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install flask flask-cors python-dotenv supabase-py
```

## Project Structure

```
backend/flask/
├── app.py
├── config.py
├── requirements.txt
├── routes/
│   ├── profiles.py
│   ├── guestbook.py
│   └── analytics.py
└── .env
```

## Configuration

Create a `.env` file:

```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
FLASK_ENV=development
FLASK_DEBUG=True
PORT=5000
```

## Running the Application

Development mode:
```bash
python app.py
```

Production mode (using Gunicorn):
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## API Endpoints

### Health Check
- `GET /health` - API health status

### Profiles
- `GET /api/profiles` - Get all profiles
- `GET /api/profiles/<id>` - Get specific profile
- `PUT /api/profiles/<id>` - Update profile

### Guestbook
- `GET /api/guestbook?profileId=xxx` - Get entries
- `POST /api/guestbook` - Add entry
- `DELETE /api/guestbook/<id>` - Delete entry (admin only)

### Analytics (optional)
- `GET /api/analytics/stats` - Get profile statistics
- `GET /api/analytics/guestbook-stats` - Get guestbook stats

## Example app.py

```python
from flask import Flask, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize Supabase
url = os.getenv("SUPABASE_URL")
key = os.getenv("SUPABASE_ANON_KEY")
supabase: Client = create_client(url, key)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"}), 200

@app.route('/api/profiles', methods=['GET'])
def get_profiles():
    try:
        response = supabase.table('profiles').select('*').execute()
        return jsonify({"profiles": response.data}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

## Deployment

To deploy Flask on Vercel:

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Create `vercel.json` in backend/flask:
```json
{
  "buildCommand": "pip install -r requirements.txt",
  "outputDirectory": ".",
  "functions": {
    "app.py": {
      "memory": 1024,
      "maxDuration": 60
    }
  }
}
```

## Notes

The Flask backend is useful for:
- Python-specific libraries and ML models
- Data analysis and reporting
- Background tasks and job processing
- Email/notification services
- File processing (images, documents)
- External API integrations

Can be deployed separately as a microservice.

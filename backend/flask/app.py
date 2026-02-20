"""
Portfolio Flask Backend Service
Lightweight Python service for portfolio API and supplementary features
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
from supabase import create_client, Client
import os
from dotenv import load_dotenv
from datetime import datetime
import logging

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize Supabase client
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_ANON_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    logger.error("Missing Supabase environment variables")
    supabase: Client = None
else:
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)


# ==================== Health & Status ====================

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        "status": "ok",
        "service": "portfolio-flask-api",
        "timestamp": datetime.now().isoformat()
    }), 200


@app.route('/status', methods=['GET'])
def status():
    """Detailed status endpoint"""
    db_status = "connected" if supabase else "disconnected"
    return jsonify({
        "status": "operational",
        "database": db_status,
        "service": "portfolio-flask-api",
        "version": "1.0.0"
    }), 200


# ==================== Profile Routes ====================

@app.route('/api/profiles', methods=['GET'])
def get_profiles():
    """Get all profiles"""
    try:
        if not supabase:
            return jsonify({"error": "Database not connected"}), 500
        
        response = supabase.table('profiles').select('*').execute()
        return jsonify({
            "profiles": response.data,
            "count": len(response.data)
        }), 200
    except Exception as e:
        logger.error(f"Error fetching profiles: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route('/api/profiles/<profile_id>', methods=['GET'])
def get_profile(profile_id):
    """Get a specific profile"""
    try:
        if not supabase:
            return jsonify({"error": "Database not connected"}), 500
        
        response = supabase.table('profiles').select('*').eq('id', profile_id).execute()
        
        if not response.data:
            return jsonify({"error": "Profile not found"}), 404
        
        return jsonify({"profile": response.data[0]}), 200
    except Exception as e:
        logger.error(f"Error fetching profile: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route('/api/profiles/<profile_id>', methods=['PUT'])
def update_profile(profile_id):
    """Update a profile"""
    try:
        if not supabase:
            return jsonify({"error": "Database not connected"}), 500
        
        data = request.get_json()
        data['updated_at'] = datetime.now().isoformat()
        
        response = supabase.table('profiles').update(data).eq('id', profile_id).execute()
        
        if not response.data:
            return jsonify({"error": "Profile not found"}), 404
        
        return jsonify({"profile": response.data[0]}), 200
    except Exception as e:
        logger.error(f"Error updating profile: {str(e)}")
        return jsonify({"error": str(e)}), 500


# ==================== Guestbook Routes ====================

@app.route('/api/guestbook', methods=['GET'])
def get_guestbook_entries():
    """Get guestbook entries for a profile"""
    try:
        if not supabase:
            return jsonify({"error": "Database not connected"}), 500
        
        profile_id = request.args.get('profileId')
        if not profile_id:
            return jsonify({"error": "profileId parameter is required"}), 400
        
        response = (supabase.table('guestbook_entries')
                   .select('*')
                   .eq('profile_id', profile_id)
                   .order('created_at', desc=True)
                   .execute())
        
        return jsonify({
            "entries": response.data,
            "count": len(response.data)
        }), 200
    except Exception as e:
        logger.error(f"Error fetching guestbook entries: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route('/api/guestbook', methods=['POST'])
def create_guestbook_entry():
    """Create a new guestbook entry"""
    try:
        if not supabase:
            return jsonify({"error": "Database not connected"}), 500
        
        data = request.get_json()
        
        # Validate required fields
        if not data.get('profileId') or not data.get('visitorName') or not data.get('message'):
            return jsonify({"error": "Missing required fields: profileId, visitorName, message"}), 400
        
        entry = {
            "profile_id": data['profileId'],
            "visitor_name": data['visitorName'],
            "visitor_email": data.get('visitorEmail'),
            "message": data['message'],
            "created_at": datetime.now().isoformat()
        }
        
        response = supabase.table('guestbook_entries').insert(entry).execute()
        
        if not response.data:
            return jsonify({"error": "Failed to create entry"}), 500
        
        return jsonify({"entry": response.data[0]}), 201
    except Exception as e:
        logger.error(f"Error creating guestbook entry: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route('/api/guestbook/<entry_id>', methods=['DELETE'])
def delete_guestbook_entry(entry_id):
    """Delete a guestbook entry (admin only)"""
    try:
        if not supabase:
            return jsonify({"error": "Database not connected"}), 500
        
        # In a real app, add authentication/authorization here
        response = supabase.table('guestbook_entries').delete().eq('id', entry_id).execute()
        
        return jsonify({"message": "Entry deleted successfully"}), 200
    except Exception as e:
        logger.error(f"Error deleting guestbook entry: {str(e)}")
        return jsonify({"error": str(e)}), 500


# ==================== Analytics Routes ====================

@app.route('/api/analytics/stats', methods=['GET'])
def get_analytics_stats():
    """Get profile statistics"""
    try:
        if not supabase:
            return jsonify({"error": "Database not connected"}), 500
        
        profile_id = request.args.get('profileId')
        if not profile_id:
            return jsonify({"error": "profileId parameter is required"}), 400
        
        # Get guestbook count
        guestbook_response = (supabase.table('guestbook_entries')
                             .select('id', count='exact')
                             .eq('profile_id', profile_id)
                             .execute())
        
        guestbook_count = guestbook_response.count or 0
        
        return jsonify({
            "profile_id": profile_id,
            "guestbook_entries": guestbook_count,
            "stats_updated": datetime.now().isoformat()
        }), 200
    except Exception as e:
        logger.error(f"Error fetching analytics: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route('/api/analytics/guestbook-stats', methods=['GET'])
def get_guestbook_stats():
    """Get guestbook statistics"""
    try:
        if not supabase:
            return jsonify({"error": "Database not connected"}), 500
        
        profile_id = request.args.get('profileId')
        if not profile_id:
            return jsonify({"error": "profileId parameter is required"}), 400
        
        # Get all entries for stats
        response = (supabase.table('guestbook_entries')
                   .select('created_at')
                   .eq('profile_id', profile_id)
                   .execute())
        
        entries = response.data or []
        
        return jsonify({
            "profile_id": profile_id,
            "total_entries": len(entries),
            "recent_entries": entries[-5:] if len(entries) >= 5 else entries,
            "stats_generated": datetime.now().isoformat()
        }), 200
    except Exception as e:
        logger.error(f"Error fetching guestbook stats: {str(e)}")
        return jsonify({"error": str(e)}), 500


# ==================== Error Handlers ====================

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({
        "error": "Endpoint not found",
        "path": request.path,
        "method": request.method
    }), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({
        "error": "Internal server error",
        "message": str(error)
    }), 500


# ==================== Main ====================

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_ENV', 'development') == 'development'
    app.run(debug=debug, host='0.0.0.0', port=port)

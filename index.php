<?php
require_once 'auth.php';
requireAuth();
$user = getCurrentUser();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Duck Gallery - Random Ducks Await!</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="background-pattern"></div>
    
    <!-- User Profile Bar -->
    <div class="user-profile-bar">
        <div class="user-info">
            <span class="user-avatar">👤</span>
            <span class="user-name">Welcome, <?php echo htmlspecialchars($user['username']); ?>!</span>
        </div>
        <a href="logout.php" class="btn-logout">Logout</a>
    </div>
    
    <!-- Main Header -->
    <header class="main-header">
        <div class="header-content">
            <h1 class="site-title">
                <span class="title-wave">🦆</span>
                <span class="title-text">Duck Gallery</span>
                <span class="title-wave">🦆</span>
            </h1>
            <p class="subtitle">Your daily dose of random ducks!</p>
        </div>
    </header>

    <!-- Navigation Grid -->
    <nav class="nav-grid">
        <button class="nav-card" data-modal="random-duck">
            <div class="nav-icon">🎲</div>
            <span class="nav-label">Random Duck</span>
        </button>
        
        <button class="nav-card" data-modal="gallery">
            <div class="nav-icon">🖼️</div>
            <span class="nav-label">Gallery</span>
        </button>
        
        <button class="nav-card" data-modal="gifs">
            <div class="nav-icon">🎬</div>
            <span class="nav-label">Duck GIFs</span>
        </button>
        
        <button class="nav-card" data-modal="http-codes">
            <div class="nav-icon">🔢</div>
            <span class="nav-label">HTTP Ducks</span>
        </button>
        
        <button class="nav-card" data-modal="about">
            <div class="nav-icon">ℹ️</div>
            <span class="nav-label">About</span>
        </button>
    </nav>

    <!-- Random Duck Modal -->
    <div class="modal" id="random-duck-modal">
        <div class="modal-header">
            <h2>🎲 Random Duck</h2>
            <button class="close-btn" data-close="random-duck-modal">[x]</button>
        </div>
        <div class="modal-content">
            <div class="duck-display">
                <img id="random-duck-img" src="" alt="Random Duck" class="duck-image">
                <div class="loading-spinner">Loading duck...</div>
            </div>
            <div class="duck-controls">
                <button class="btn btn-primary" id="new-duck-btn">Get New Duck!</button>
                <button class="btn btn-secondary" id="toggle-type-btn">Switch to GIF</button>
            </div>
            <p class="duck-info" id="duck-info"></p>
        </div>
    </div>

    <!-- Gallery Modal -->
    <div class="modal" id="gallery-modal">
        <div class="modal-header">
            <h2>🖼️ Duck Gallery</h2>
            <button class="close-btn" data-close="gallery-modal">[x]</button>
        </div>
        <div class="modal-content">
            <div class="gallery-filters">
                <button class="filter-btn active" data-type="jpg">JPG Ducks</button>
                <button class="filter-btn" data-type="gif">GIF Ducks</button>
            </div>
            <div class="gallery-grid" id="gallery-grid">
                <div class="loading-spinner">Loading gallery...</div>
            </div>
        </div>
    </div>

    <!-- GIFs Modal -->
    <div class="modal" id="gifs-modal">
        <div class="modal-header">
            <h2>🎬 Duck GIFs</h2>
            <button class="close-btn" data-close="gifs-modal">[x]</button>
        </div>
        <div class="modal-content">
            <div class="gallery-grid" id="gifs-grid">
                <div class="loading-spinner">Loading GIFs...</div>
            </div>
        </div>
    </div>

    <!-- HTTP Codes Modal -->
    <div class="modal" id="http-codes-modal">
        <div class="modal-header">
            <h2>🔢 HTTP Status Ducks</h2>
            <button class="close-btn" data-close="http-codes-modal">[x]</button>
        </div>
        <div class="modal-content">
            <p class="modal-description">Ducks representing HTTP status codes!</p>
            <div class="http-grid">
                <button class="http-btn" data-code="200">200 OK</button>
                <button class="http-btn" data-code="400">400 Bad Request</button>
                <button class="http-btn" data-code="404">404 Not Found</button>
                <button class="http-btn" data-code="500">500 Server Error</button>
                <button class="http-btn" data-code="418">418 I'm a teapot</button>
            </div>
            <div class="http-duck-display">
                <img id="http-duck-img" src="" alt="HTTP Status Duck" class="duck-image">
            </div>
        </div>
    </div>

    <!-- About Modal -->
    <div class="modal" id="about-modal">
        <div class="modal-header">
            <h2>ℹ️ About Duck Gallery</h2>
            <button class="close-btn" data-close="about-modal">[x]</button>
        </div>
        <div class="modal-content">
            <div class="about-content">
                <p>Welcome to the <strong>Duck Gallery</strong>! 🦆</p>
                <p>This highly animated website showcases random duck images powered by the <a href="https://random-d.uk/api" target="_blank">random-d.uk API</a>.</p>
                
                <h3>Features:</h3>
                <ul>
                    <li>🎲 Random duck images (JPG & GIF)</li>
                    <li>🖼️ Browse the complete duck gallery</li>
                    <li>🎬 Animated duck GIFs</li>
                    <li>🔢 HTTP status code ducks</li>
                    <li>✨ Draggable modal windows</li>
                    <li>💫 Smooth animations throughout</li>
                </ul>
                
                <h3>Tech Stack:</h3>
                <ul>
                    <li>PHP for server-side rendering</li>
                    <li>JavaScript for interactivity</li>
                    <li>CSS3 for animations</li>
                </ul>
                
                <p class="api-credit">Powered by <a href="https://random-d.uk" target="_blank">random-d.uk</a></p>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>

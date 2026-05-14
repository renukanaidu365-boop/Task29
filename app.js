// CUSTOM HOOK: useFetch
// This custom hook handles API data fetching
function useFetch(url) {
    // States for data, loading, and error
    const [data, setData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    // Function to fetch data
    const fetchData = async () => {
        setLoading(true);
        setError(null);
        
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            setData(result);
            setLoading(false);
        } catch (err) {
            // Check if offline
            if (!navigator.onLine) {
                setError('You are offline. Please check your internet connection and reload.');
            } else {
                setError(err.message);
            }
            setLoading(false);
        }
    };

    // Fetch data when component mounts or URL changes
    React.useEffect(() => {
        fetchData();
    }, [url]);

    // Return data, loading state, error, and refetch function
    return { data, loading, error, refetch: fetchData };
}

// PHOTO CARD COMPONENT
// Displays individual photo with title and description
function PhotoCard({ photo }) {
    return (
        <div className="photo-card">
            <div className="photo-placeholder">
                <i className="fas fa-image"></i>
                <span className="dimension">600 x 600</span>
            </div>
            <div className="photo-info">
                <div className="photo-title">
                    <i className="fas fa-heading"></i> {photo.title || 'Untitled'}
                </div>
                <div className="photo-description">
                    <i className="fas fa-align-left"></i> {photo.description || 'No description available'}
                </div>
            </div>
        </div>
    );
}

// MAIN APP COMPONENT
// Uses custom hook to fetch and display data
function App() {
    // Using our custom hook to fetch photos
    const apiUrl = 'https://jsonplaceholder.typicode.com/photos?_limit=12';
    
    const { data: photos, loading, error, refetch } = useFetch(apiUrl);

    // Check online/offline status
    const [isOnline, setIsOnline] = React.useState(navigator.onLine);

    React.useEffect(() => {
        // Listen for online/offline events
        const handleOnline = () => {
            setIsOnline(true);
            refetch(); // Auto refetch when back online
        };
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, [refetch]);

    // Display loading state
    if (loading) {
        return (
            <div>
                <Header />
                <CustomHookInfo />
                <div className="loading-container">
                    <div className="spinner"></div>
                    <h3>Fetching data from API...</h3>
                    <p>Please wait while we load the photos</p>
                </div>
                <VideoSection />
                <Footer />
            </div>
        );
    }

    // Display error state with retry button - NO FALLBACK DATA
    if (error) {
        return (
            <div>
                <Header />
                <CustomHookInfo />
                
                <div className="error-container">
                    <i className="fas fa-exclamation-circle"></i>
                    <h2>Error Loading Data</h2>
                    <p>{error}</p>
                    <button className="retry-btn" onClick={refetch}>
                        <i className="fas fa-sync-alt"></i> Retry Fetch
                    </button>
                </div>
                
                <VideoSection />
                <Footer />
            </div>
        );
    }

    // Display success state with data
    return (
        <div>
            <Header />
            <CustomHookInfo />
            
            <div className="photos-section">
                <h2><i className="fas fa-images"></i> Photos Gallery</h2>
                <div className="photos-grid">
                    {photos && photos.map(photo => (
                        <PhotoCard key={photo.id} photo={photo} />
                    ))}
                </div>
            </div>
            
            <VideoSection />
            <Footer />
        </div>
    );
}


// HEADER COMPONENT
function Header() {
    return (
        <div className="header">
            <h1><i className="fas fa-hook"></i> Task 29: Custom Hooks (useFetch)</h1>
            <p>Custom hook for API data fetching with error handling</p>
        </div>
    );
}


// CUSTOM HOOK INFO COMPONENT
function CustomHookInfo() {
    return (
        <div className="hook-info">
            <h3><i className="fas fa-code"></i> Custom Hook: useFetch</h3>
            <p>This custom hook accepts a URL parameter and returns:</p>
            <code>{`const { data, loading, error, refetch } = useFetch(url);`}</code>
            <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <span><i className="fas fa-database"></i> data: Fetched API data</span>
                <span><i className="fas fa-spinner"></i> loading: Loading state</span>
                <span><i className="fas fa-exclamation-triangle"></i> error: Error message</span>
                <span><i className="fas fa-sync"></i> refetch: Retry function</span>
            </div>
        </div>
    );
}

// VIDEO SECTION COMPONENT
function VideoSection() {
    return (
        <div className="video-section" onClick={() => alert("Video tutorial would play here!\n\nThis task demonstrates:\n- Custom Hook (useFetch)\n- API data fetching\n- Loading & Error states\n- Retry functionality")}>
            <i className="fas fa-play-circle"></i>
            <h3>Click to Watch Video Tutorial</h3>
            <p>Click the image above to watch the video and understand the Task</p>
        </div>
    );
}

// FOOTER COMPONENT

function Footer() {
    return (
        <div className="footer">
            <p><i className="fab fa-react"></i> Task 29 - Custom Hooks (useFetch) | MERN Stack</p>
            <p style={{ marginTop: '10px', fontSize: '12px' }}>
                <i className="fas fa-sync-alt"></i> Click Retry to fetch data again
            </p>
        </div>
    );
}


// RENDER APP

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
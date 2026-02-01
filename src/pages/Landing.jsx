// src/pages/Landing.jsx
export default function Landing() {
    return (
        <div className="landing">
            <section className="animated-fade-in" style={{ animationDelay: '0.2s' }}>
                <h1>IndiBreed: Smarter Breed Recognition for a Smarter Future</h1>
                <p>
                    Welcome to <strong>IndiBreed</strong> — the next-gen platform that makes cattle and buffalo breed recognition
                    <strong> simple, accurate, and reliable</strong>. Powered by state-of-the-art AI (EfficientNet + Vision Transformers),
                    IndiBreed works even in <strong>low-connectivity rural environments</strong>, helping farmers, field workers, and
                    governments maintain accurate livestock records with ease.
                </p>
                <p>
                    Think of it as more than just an AI tool — it’s a <strong>complete livestock ecosystem</strong> designed to improve
                    genetics, nutrition, disease management, and farmer access to schemes and subsidies.
                </p>
            </section>

            <section className="animated-fade-in" style={{ animationDelay: '0.4s' }}>
                <h2>Why IndiBreed?</h2>
                <ul>
                    <li><strong>No guesswork</strong> — instant, AI-driven breed recognition from a simple photo.</li>
                    <li><strong>Built for the field</strong> — works smoothly offline or in low-internet areas.</li>
                    <li><strong>Trusted data</strong> — seamless integration with Bharat Pashudhan App (BPA).</li>
                    <li><strong>Farmer-focused</strong> — unlocks breed-specific advisories, subsidies, and schemes.</li>
                </ul>
                <p>
                    In short: IndiBreed makes livestock management smarter, faster, and more reliable.
                </p>
            </section>

            <section className="animated-fade-in" style={{ animationDelay: '0.6s' }}>
                <h2>How It Works</h2>
                <p>
                    Upload a photo → Our AI preprocesses it → Get <strong>instant breed predictions with confidence scores</strong>.
                    If uncertain, IndiBreed suggests the <strong>top-3 breeds</strong> for quick validation.
                </p>
                <p>
                    Every prediction is stored securely, improving accuracy over time through continuous retraining on
                    real-world field data. This means IndiBreed keeps getting <strong>smarter the more it’s used</strong>.
                </p>
            </section>

            <section className="animated-fade-in" style={{ animationDelay: '0.8s' }}>
                <h2>What Makes IndiBreed Unique?</h2>
                <ul>
                    <li>Handles <strong>crossbreeds</strong> & works in tough conditions (lighting, poses, rural setups).</li>
                    <li>A <strong>one-stop livestock hub</strong> — predictions + verified breed data in one place.</li>
                    <li><strong>Scalable & future-ready</strong> — can expand to disease detection & new breeds.</li>
                    <li>Collaborates with <strong>ICAR, NDDB, NDRI</strong> to build a massive, reliable dataset.</li>
                </ul>
                <p>
                    With IndiBreed, you don’t just identify breeds — you unlock <strong>data, insights, and empowerment</strong> for
                    farmers and the dairy industry.
                </p>
            </section>

            <section className="animated-fade-in" style={{ animationDelay: '1.0s' }}>
                <h2>Benefits At a Glance</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h3>For Farmers</h3>
                        <ul>
                            <li>Easy access to schemes & subsidies</li>
                            <li>Breed-specific nutrition & care tips</li>
                            <li>Boosted productivity & profitability</li>
                        </ul>
                    </div>
                    <div>
                        <h3>For Field Workers</h3>
                        <ul>
                            <li>Simple mobile/web interface</li>
                            <li>Accurate BPA record-keeping</li>
                            <li>Reduced manual errors</li>
                        </ul>
                    </div>
                    <div>
                        <h3>For Governments</h3>
                        <ul>
                            <li>Smarter data-driven policies</li>
                            <li>Reliable tracking of indigenous breeds</li>
                            <li>Support for SDG-aligned programs</li>
                        </ul>
                    </div>
                    <div>
                        <h3>For Industry</h3>
                        <ul>
                            <li>Stronger supply chains</li>
                            <li>Reliable livestock data for R&D</li>
                            <li>Opportunities for agri-tech innovation</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="animated-fade-in" style={{ animationDelay: '1.2s' }}>
                <h2>Join the IndiBreed Movement</h2>
                <p>
                    With 50,000+ images and growing, IndiBreed is not just a product — it’s a <strong>community-driven effort</strong>
                    to preserve indigenous breeds, empower farmers, and revolutionize livestock management.
                </p>
                <p>
                    Whether you’re a farmer, a field worker, or part of the dairy industry — <strong>IndiBreed is built for you.</strong>
                </p>
                <button className="cta-button">Get Started Today</button>
            </section>

            <footer style={{
                backgroundColor: 'var(--dark-surface)',
                color: 'var(--secondary-text)',
                textAlign: 'center',
                padding: '2rem',
                borderTop: '1px solid var(--border-color)',
                marginTop: '2rem'
            }}>
                <p>&copy; {new Date().getFullYear()} IndiBreed. All rights reserved.</p>
            </footer>
        </div>
    );
}

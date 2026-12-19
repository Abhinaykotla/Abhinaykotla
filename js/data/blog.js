// Writing: the posts, newest first. Each post is a full HTML string in `content`, with its images in
// js/data/images/blog/<slug>/. `status` is "published" or "coming-soon". js/blog.js draws the list
// (blog.html) and a post (blog-post.html?slug=<slug>); the home page lists them too.
const blogData = [
    {
        "title": "EdgeConnect+: Adversarial Inpainting with Edge and Color Guidance",
        "excerpt": "A three-stage deep learning pipeline that enhances image inpainting by integrating structural edges and color priors. EdgeConnect+ improves visual realism and semantic coherence in challenging masked regions.",
        "date": "2025-07-30",
        "readTime": "10 min read",
        "tags": ["Deep Learning", "Computer Vision", "GANs", "Image Inpainting"],
        "image": "js/data/images/blog/edgeconnect-plus-blog-hero.png",
        "slug": "edgeconnect-plus-inpainting",
        "featured": true,
        "category": "AI & Machine Learning",
        "author": "Abhinay Kotla",
        "status": "published",
        "content": `
    <h2>Introduction</h2>
    <p>Image inpainting involves reconstructing missing or corrupted regions of an image to achieve seamless and realistic restoration. Traditional methods such as diffusion- or patch-based techniques often fall short in recovering complex structures or textures. EdgeConnect+ is a deep generative model that advances this task by combining structural and chromatic cues within a modular three-stage architecture.</p>
    <p>This project builds upon the original EdgeConnect model by introducing an additional color guidance module and enhanced fusion strategy, leading to improved semantic and perceptual fidelity.</p>

    <h2>Architecture Overview</h2>
    <p>EdgeConnect+ follows a sequential pipeline:</p>
    <ol>
      <li><strong>Edge Generator (G1):</strong> Predicts structural contours from grayscale masked inputs and binary masks.</li>
      <li><strong>Color Guidance:</strong> Applies TELEA inpainting to produce low-frequency chromatic priors that maintain spatial coherence.</li>
      <li><strong>Inpainting Generator (G2):</strong> Synthesizes final output conditioned on both edge and color guidance.</li>
    </ol>
    <p>This fused approach helps the model generate sharper details and natural transitions in challenging inpainting tasks.</p>
    <div class="image-wrapper">
        <img src="js/data/images/blog/edgeconnect-plus-inpainting/architecture-diagram.png" alt="EdgeConnect+ Architecture (Figure 5 in paper)" class="full-width-image" width="1286" height="553" loading="lazy" decoding="async">
    </div>

    <h2>Dataset and Preprocessing</h2>
    <p>The model was trained and evaluated on the CelebA dataset, which contains over 200,000 facial images. All images were center-cropped and resized to 256×256. Irregular binary masks covering ≥20% of the image were applied to simulate missing regions.</p>
    <p>We used Canny edge detection for both masked inputs and ground truth edge supervision. TELEA inpainting was applied to masked RGB inputs to generate color priors. These priors were fused with predicted edges to form the 7-channel guidance image used in G2.</p>
    <img src="js/data/images/blog/edgeconnect-plus-inpainting/Fig1.jpg" alt="Sample inputs, edge maps, and guidance (Figures 1–4 in paper)" width="256" height="256" loading="lazy" decoding="async">

    <h2>Model Details</h2>

    <h3>Edge Generator (G1)</h3>
    <p>G1 is a dilated residual network that receives a concatenation of grayscale input, masked edge map, and binary mask. The discriminator D1 enforces realism in predicted edges via adversarial training. G1 is trained using:</p>
    <ul>
      <li>L1 Loss</li>
      <li>Adversarial Loss (PatchGAN)</li>
      <li>Feature Matching Loss</li>
    </ul>
    <img src="js/data/images/blog/edgeconnect-plus-inpainting/Fig7.png" alt="Edge generation results (Figure 7 in paper)" class="diagram-image" width="1200" height="600" loading="lazy" decoding="async">

    <h3>Color Guidance</h3>
    <p>To enhance chromatic consistency, we use the TELEA algorithm to create a blurred approximation of color in the missing regions. This low-frequency color map is overlaid with the edge map to form the fused guidance image.</p>
    <img src="js/data/images/blog/edgeconnect-plus-inpainting/Fig9.png" alt="Color and edge guidance fusion (Figure 9 in paper)" width="631" height="632" loading="lazy" decoding="async">

    <h3>Final Inpainting Generator (G2)</h3>
    <p>G2 accepts the 7-channel input (masked RGB image + fused guidance + mask) and reconstructs the full image. It uses residual blocks and transposed convolutions, eliminating skip connections for better memory and modularity. It is trained with:</p>
    <ul>
      <li>L1 Loss</li>
      <li>Adversarial Loss</li>
      <li>Perceptual Loss (VGG16)</li>
      <li>Style Loss (Gram matrices)</li>
      <li>Feature Matching Loss</li>
    </ul>
    <img src="js/data/images/blog/edgeconnect-plus-inpainting/loss_trends_g2.png" alt="G2 loss plots (Figure 13 in paper)" width="2000" height="1200" loading="lazy" decoding="async">

    <h2>Results</h2>
    <p>EdgeConnect+ demonstrates promising improvements over the baseline EdgeConnect and Fusion Label methods. Below is a summary of the results on the CelebA test set:</p>
    <table>
      <thead>
        <tr>
          <th>Metric</th><th>Fusion Label</th><th>EdgeConnect</th><th>EdgeConnect+</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>PSNR</td><td>29.16</td><td>25.28</td><td>25.23</td></tr>
        <tr><td>SSIM</td><td>0.9235</td><td>0.846</td><td>0.864</td></tr>
        <tr><td>L1 Loss (%)</td><td>n/a</td><td>3.03</td><td>4.83</td></tr>
        <tr><td>FID</td><td>n/a</td><td>2.82</td><td>2.94</td></tr>
        <tr><td>LPIPS</td><td>n/a</td><td>n/a</td><td>0.193</td></tr>
      </tbody>
    </table>
    <p>Qualitative results reveal that EdgeConnect+ produces more coherent structure and color transitions in comparison to baselines.</p>
    <img src="js/data/images/blog/edgeconnect-plus-inpainting/Fig10.png" alt="Visual comparisons with baselines (Figures 10–14 in paper)" width="1400" height="800" loading="lazy" decoding="async">

    <h2>Challenges and Takeaways</h2>
    <p>Training stability, color bleeding, and guidance image artifacts were initial challenges. These were addressed by replacing Gaussian blur with TELEA inpainting, incorporating gradient penalty for discriminators, and using perceptual/style losses to stabilize G2 outputs.</p>
    <p>Another key insight was that combining color and edge priors early in the pipeline helps the model synthesize content that aligns better both spatially and semantically.</p>

    <h2>Conclusion and Future Work</h2>
    <p>EdgeConnect+ advances generative image inpainting by fusing structure and color into a guided framework. While preliminary results are promising, further training and architectural enhancements such as attention-based fusion and learnable color modules may further improve results.</p>
    <p>The project also opens doors to extending this method to general-purpose datasets like Places2 or integrating multimodal guidance like depth or semantic maps.</p>

    <h2>GitHub and Citation</h2>
    <p>Check out the full codebase and training scripts on GitHub: <a href="https://github.com/Abhinaykotla/EdgeConnect_Plus_Inpainting_with_Edge_and_Color_Guidance">EdgeConnect+</a></p>
    <p><i>If citing this work, please use the report titled: "EdgeConnect+: Adversarial Inpainting with Edge and Color Guidance" by Abhinay Kotla and Sanjana Ravi Prakash, University of Texas at Arlington, 2025.</i></p>
    `
    },
    {
        title: "Building a Community Forum Platform with React and Firebase",
        excerpt: "A comprehensive guide to developing TuneParams.ai's community platform. Learn about implementing user authentication, real-time discussions, admin dashboards, and scalable architecture using React and Firebase.",
        date: "2025-01-20",
        readTime: "14 min read",
        tags: ["React", "Firebase", "Web Development", "Full-Stack", "Community Platform"],
        image: "js/data/images/blog/react-firebase-forum-blog.png",
        slug: "tuneparams-community-platform",
        featured: false,
        category: "Web Development",
        author: "Abhinay Kotla",
        status: "coming-soon",
        content: ""
    },
    {
        title: "Transformer Architecture: Beyond BERT and GPT",
        excerpt: "An in-depth exploration of transformer models, attention mechanisms, and their evolution in modern NLP. Understanding the mathematical foundations and practical implementations.",
        date: "2025-02-01",
        readTime: "12 min read",
        tags: ["Transformers", "NLP", "Attention"],
        image: "js/data/images/blog/transformer-architecture-blog.png",
        slug: "transformer-architecture",
        featured: false,
        category: "Deep Learning",
        author: "Abhinay Kotla",
        status: "coming-soon",
        content: ""
    }
];

if (typeof window !== 'undefined') {
    window.blogData = blogData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = blogData;
}

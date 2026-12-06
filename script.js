"use strict";

/* ==========================================
   MATH 461 — INTERACTIVE ML STUDIO
   Main JavaScript Application
========================================== */

const topics = [
  {
    id: 1, name: "Introduction to Machine Learning",
    group: "Foundations",
    description: "Understand how computers learn patterns from data.",
    what: "Machine Learning is a branch of Artificial Intelligence that enables computers to learn patterns from data and make predictions or decisions.",
    why: "It helps solve problems where manually writing every rule is difficult.",
    how: "A model learns relationships from training data and uses them to predict outcomes for new observations.",
    where: "Healthcare, banking, education, agriculture, business and technology.",
    when: "Use ML when patterns in data can help automate predictions or decisions.",
    equation: "Prediction: ŷ = f(X; θ)",
    example: "A model can learn from historical house data and estimate the price of a new house."
  },
  {
    id: 2, name: "Mathematical Foundations",
    group: "Mathematics",
    description: "Explore vectors, matrices, probability and optimization.",
    what: "Mathematics provides the language and tools used to represent data, define models and measure learning.",
    why: "ML algorithms depend on mathematical concepts to learn and evaluate patterns.",
    how: "Linear algebra represents features, calculus supports optimization, and probability models uncertainty.",
    where: "Model training, feature representation, classification and prediction.",
    when: "These foundations are useful throughout the ML workflow.",
    equation: "y = w₁x₁ + w₂x₂ + b",
    example: "A weighted sum combines multiple input features to produce a model output."
  },
  {
    id: 3, name: "Data Representation",
    group: "Data",
    description: "Learn how observations and features are represented.",
    what: "Data representation describes how real-world observations are converted into numerical or categorical features.",
    why: "Algorithms require structured inputs that can be processed computationally.",
    how: "Represent observations as rows and features as columns in a data matrix.",
    where: "Tables, images, text, sensor records and business datasets.",
    when: "Before preprocessing and model training.",
    equation: "X ∈ Rⁿˣᵖ",
    example: "A student dataset may contain attendance, study hours and examination marks."
  },
  {
    id: 4, name: "Scikit-learn",
    group: "Tools",
    description: "Explore Python tools for machine learning.",
    what: "Scikit-learn is a Python library that provides tools for preprocessing, model training and evaluation.",
    why: "It makes common ML workflows easier to implement and reproduce.",
    how: "Import a model, prepare data, fit the model and evaluate predictions.",
    where: "Python projects, research and educational experiments.",
    when: "When building conventional machine learning workflows in Python.",
    equation: "model.fit(X_train, y_train)",
    example: "Use KNeighborsClassifier to train a nearest-neighbour classification model."
  },
  {
    id: 5, name: "Data Acquisition & Web Scraping",
    group: "Data",
    description: "Understand how data is collected from different sources.",
    what: "Data acquisition is the process of obtaining information for analysis and model development.",
    why: "A machine learning model needs relevant and reliable data.",
    how: "Collect data from permitted files, databases, APIs or websites.",
    where: "Research, business analytics and data science projects.",
    when: "At the beginning of a data-driven project.",
    equation: "D = {x₁, x₂, ..., xₙ}",
    example: "A researcher may collect publicly available weather observations for forecasting."
  },
  {
    id: 6, name: "Data Wrangling & Preprocessing",
    group: "Data",
    description: "Prepare raw data for reliable model training.",
    what: "Preprocessing transforms raw data into a suitable format for analysis.",
    why: "Missing values, inconsistent formats and duplicate records can affect model quality.",
    how: "Inspect, clean, transform and validate the dataset.",
    where: "Almost every practical ML project.",
    when: "After data collection and before model training.",
    equation: "X_clean = Transform(X_raw)",
    example: "A missing numerical value may be handled using a suitable imputation strategy."
  },
  {
    id: 7, name: "Feature Engineering",
    group: "Data",
    description: "Create useful features from available information.",
    what: "Feature engineering is the process of selecting, transforming or creating input variables.",
    why: "Useful features can help a model identify meaningful patterns.",
    how: "Apply domain knowledge, transformations and feature selection.",
    where: "Prediction, classification and business analytics.",
    when: "During data preparation and model development.",
    equation: "X' = g(X)",
    example: "A transaction timestamp can be transformed into hour, day and month features."
  },
  {
    id: 8, name: "Model Training & Validation",
    group: "Learning Process",
    description: "Understand training, validation and testing.",
    what: "Model training estimates model parameters from examples.",
    why: "The model must learn patterns and also be evaluated on unseen data.",
    how: "Split data, train the model, validate settings and evaluate test performance.",
    where: "All supervised learning workflows.",
    when: "After data preparation.",
    equation: "θ* = argminθ L(θ)",
    example: "Training data teaches a classifier while test data helps evaluate generalization."
  },
  {
    id: 9, name: "k-Nearest Neighbors (kNN)",
    group: "Supervised",
    description: "Classify observations using nearby data points.",
    what: "kNN predicts a class using the labels of its nearest training observations.",
    why: "It provides a simple, intuitive method for similarity-based classification.",
    how: "Calculate distances, select k neighbours and determine the majority class.",
    where: "Pattern recognition, recommendation and classification tasks.",
    when: "When a distance-based method is suitable for the dataset.",
    equation: "d(x,y) = √Σ(xᵢ − yᵢ)²",
    example: "If most of the nearest neighbours belong to Class A, a new observation may be classified as A."
  },
  {
    id: 10, name: "Naive Bayes",
    group: "Supervised",
    description: "Explore probability-based classification.",
    what: "Naive Bayes is a family of probabilistic classifiers based on Bayes' theorem.",
    why: "It provides a computationally efficient approach to classification.",
    how: "Estimate class probabilities and combine feature likelihoods under a conditional independence assumption.",
    where: "Text classification, spam filtering and document categorization.",
    when: "When a probabilistic baseline is useful, especially for high-dimensional data.",
    equation: "P(C|X) = P(X|C)P(C) / P(X)",
    example: "A text classifier can estimate whether a message belongs to a particular category."
  },
  {
    id: 11, name: "Linear Regression",
    group: "Supervised",
    description: "Model relationships between numerical variables.",
    what: "Linear Regression models a numerical outcome as a linear function of input features.",
    why: "It provides an interpretable approach to estimating continuous values.",
    how: "Estimate coefficients by minimizing a loss such as the sum of squared errors.",
    where: "Forecasting, price estimation and trend analysis.",
    when: "When a linear relationship is a reasonable approximation.",
    equation: "ŷ = β₀ + β₁x",
    example: "Estimate a numerical outcome using one or more explanatory variables."
  },
  {
    id: 12, name: "Logistic Regression",
    group: "Supervised",
    description: "Estimate probabilities for classification.",
    what: "Logistic Regression estimates the probability of a class using a logistic function.",
    why: "It provides a useful and interpretable classification method.",
    how: "Calculate a weighted input and transform it into a probability.",
    where: "Risk classification, medical screening and customer analytics.",
    when: "For classification tasks where a probability estimate is useful.",
    equation: "σ(z) = 1 / (1 + e⁻ᶻ)",
    example: "A model estimates the probability that an observation belongs to Class 1."
  },
  {
    id: 13, name: "Support Vector Machines",
    group: "Supervised",
    description: "Understand maximum-margin classification.",
    what: "SVM is a supervised learning method that finds a decision boundary with a large margin between classes.",
    why: "It can be effective in high-dimensional feature spaces.",
    how: "Identify support vectors and optimize a separating boundary.",
    where: "Text classification, image recognition and pattern analysis.",
    when: "When a margin-based classifier is appropriate.",
    equation: "f(x) = wᵀx + b",
    example: "An SVM can learn a boundary that separates two categories of observations."
  },
  {
    id: 14, name: "Decision Trees",
    group: "Supervised",
    description: "Learn rule-based prediction and classification.",
    what: "A Decision Tree predicts outcomes using a sequence of feature-based decisions.",
    why: "Its decision rules can be easier to interpret than many complex models.",
    how: "Select splits that improve a criterion such as information gain or reduce impurity.",
    where: "Business decisions, risk analysis and classification.",
    when: "When interpretable decision rules are important.",
    equation: "Gini = 1 − Σ pᵢ²",
    example: "A tree can classify an observation using a sequence of feature conditions."
  },
  {
    id: 15, name: "Random Forests",
    group: "Supervised",
    description: "Combine multiple decision trees.",
    what: "Random Forest is an ensemble method that combines predictions from multiple decision trees.",
    why: "Combining trees can improve stability and reduce the variance of individual trees.",
    how: "Train trees using bootstrap samples and randomized feature subsets.",
    where: "Risk prediction, business analytics and classification.",
    when: "When a tree ensemble is suitable for the task and dataset.",
    equation: "Prediction = Aggregate(T₁, T₂, ..., Tₙ)",
    example: "Several trees can vote to determine the predicted class."
  },
  {
    id: 16, name: "Principal Component Analysis",
    group: "Unsupervised",
    description: "Reduce dimensionality while retaining variation.",
    what: "PCA is a dimensionality reduction technique that transforms features into principal components.",
    why: "It can simplify data representation and support visualization.",
    how: "Center or scale data as appropriate, calculate components and project observations.",
    where: "Exploratory analysis, visualization and feature compression.",
    when: "When a lower-dimensional representation is useful.",
    equation: "Z = XW",
    example: "A dataset with many features can be projected onto two principal components for visualization."
  },
  {
    id: 17, name: "Manifold Learning",
    group: "Unsupervised",
    description: "Explore nonlinear low-dimensional data structures.",
    what: "Manifold learning methods seek lower-dimensional representations of data with nonlinear structure.",
    why: "Some complex datasets have structure that linear projections may not capture well.",
    how: "Methods such as MDS, Isomap and LLE use different notions of distance or neighbourhood structure.",
    where: "Exploratory visualization and representation learning.",
    when: "When nonlinear structure is suspected in high-dimensional data.",
    equation: "X ∈ Rᵖ → Z ∈ Rᵈ",
    example: "A curved synthetic dataset can be explored through a lower-dimensional embedding."
  },
  {
    id: 18, name: "k-Means Clustering",
    group: "Unsupervised",
    description: "Group observations using cluster centres.",
    what: "k-Means is an unsupervised algorithm that partitions observations into k clusters.",
    why: "It helps discover groups in data without requiring class labels.",
    how: "Initialize centres, assign observations, update centres and repeat.",
    where: "Customer segmentation, exploratory analysis and grouping.",
    when: "When clusters based on feature similarity are meaningful.",
    equation: "J = Σ Σ ||xᵢ − μₖ||²",
    example: "Observations can be grouped into clusters based on their numerical features."
  },
  {
    id: 19, name: "Face Detection Pipeline",
    group: "Computer Vision",
    description: "Understand a basic computer vision detection workflow.",
    what: "Face detection identifies image regions that are likely to contain faces.",
    why: "It is a useful example of a computer vision pipeline.",
    how: "A typical pipeline loads an image, prepares it, applies a detector and evaluates candidate regions.",
    where: "Image organization, photography tools and computer vision research.",
    when: "When an application needs to locate faces in images, with appropriate privacy safeguards.",
    equation: "Image → Features → Detection → Bounding Regions",
    example: "A detector can identify candidate face regions in a sample image."
  }
];

const pages = {
  home: "Overview",
  foundations: "Mathematical Foundations",
  data: "Data Laboratory",
  supervised: "Supervised Learning",
  unsupervised: "Unsupervised Learning",
  lab: "Interactive Lab",
  visualizations: "Visualization Gallery",
  animations: "Animation Laboratory",
  playground: "What-if Playground",
  comparison: "Algorithm Comparison",
  applications: "Real-world Applications",
  artifacts: "Digital Artifacts",
  python: "Python & Scikit-learn",
  datasets: "Dataset Repository",
  assessment: "Assessment Centre",
  project: "Semester Project",
  about: "About & References"
};

const $ = (selector) => document.querySelector(selector);

let completed = new Set();
let currentPage = "home";
let currentTopic = null;
let experimentPoints = [];

function updateProgress() {
  const count = completed.size;
  $("#progressText").textContent = `${count} / 19`;
  $("#bar").style.width = `${count / 19 * 100}%`;
}

function markCompleted(id) {
  completed.add(id);
  updateProgress();
}

function createModuleCards(filter = () => true) {
  const grid = $("#moduleGrid");
  if (!grid) return;

  grid.innerHTML = "";

  topics.filter(filter).forEach(topic => {
    const card = document.createElement("button");
    card.className = "module-card";
    card.innerHTML = `
      <span class="module-number">MODULE ${String(topic.id).padStart(2,"0")}</span>
      <h3>${topic.name}</h3>
      <p>${topic.description}</p>
    `;
    card.addEventListener("click", () => showTopic(topic.id));
    grid.appendChild(card);
  });
}

function setPage(page) {
  currentPage = page;
  currentTopic = null;

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  $("#crumb").textContent = pages[page]?.toUpperCase() || "OVERVIEW";
  $("#sidebar").classList.remove("open");

  if (page === "home") {
    renderHome();
  } else {
    renderPage(page);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  const content = $("#content");
  content.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow">YOUR MACHINE LEARNING WORKSPACE</div>
        <h1>Explore Machine Learning.<br><em>Understand the Mathematics.</em></h1>
        <p>Continue your learning journey through mathematical concepts, algorithms, data experiments and practical applications.</p>
        <div class="hero-actions">
          <button class="primary-button" id="homeExplore">Explore Modules ↗</button>
          <button class="secondary-button" id="homeLab">Open Interactive Lab</button>
        </div>
      </div>
      <div class="hero-visual">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <div class="orbit orbit-three"></div>
        <div class="core-node">ML</div>
        <span class="node node-a">∑</span>
        <span class="node node-b">01</span>
        <span class="node node-c">AI</span>
        <span class="node node-d">ƒ(x)</span>
        <div class="visual-caption">MATHEMATICS · DATA · MODELS</div>
      </div>
    </section>

    <section class="stats-grid">
      <article class="stat-card"><p>Core learning topics</p><h2>19</h2><small>Fundamentals of ML</small></article>
      <article class="stat-card"><p>Completed modules</p><h2>${completed.size}</h2><small>Your local learning progress</small></article>
      <article class="stat-card"><p>Learning approach</p><h2>3D</h2><small>Mathematics and visualization</small></article>
      <article class="stat-card"><p>Academic session</p><h2>2026</h2><small>Fall semester</small></article>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <div><span class="section-kicker">CURRICULUM</span><h2>Explore the 19 learning modules</h2><p>Select a topic to explore its concepts, equations and examples.</p></div>
      </div>
      <div class="module-grid" id="moduleGrid"></div>
    </section>
  `;

  createModuleCards();

  $("#homeExplore").addEventListener("click", () => {
    document.querySelector(".section-block").scrollIntoView({ behavior: "smooth" });
  });

  $("#homeLab").addEventListener("click", () => setPage("lab"));
}

function renderPage(page) {
  const content = $("#content");

  const header = `
    <div class="section-heading">
      <div>
        <span class="section-kicker">MATH 461 LEARNING ENVIRONMENT</span>
        <h2>${pages[page]}</h2>
        <p>Explore concepts, methods, examples and practical learning activities.</p>
      </div>
    </div>
  `;

  const sections = {
    foundations: `
      <div class="content-card">
        <h3>Mathematics behind Machine Learning</h3>
        <p>Mathematical foundations help explain how algorithms represent data, measure similarity, estimate probabilities and optimize model parameters.</p>
        <ul>
          <li><b>Linear Algebra:</b> vectors, matrices, dot products and transformations.</li>
          <li><b>Calculus:</b> derivatives, gradients and optimization.</li>
          <li><b>Probability:</b> conditional probability, distributions and uncertainty.</li>
          <li><b>Statistics:</b> mean, variance, correlation and sampling.</li>
          <li><b>Optimization:</b> loss functions and parameter estimation.</li>
        </ul>
        <div class="detail-equation">y = wᵀx + b &nbsp; | &nbsp; θ* = argminθ L(θ)</div>
      </div>
      ${topicCards([2,8,9,10,11,12,13,14,15,16])}
    `,
    data: `
      <div class="content-card">
        <h3>Data preparation workflow</h3>
        <p>Reliable machine learning begins with understanding and preparing the data. Every transformation should be documented and checked.</p>
        <ul>
          <li>Data acquisition and source documentation</li>
          <li>Exploratory data analysis</li>
          <li>Missing-value and duplicate checks</li>
          <li>Encoding and scaling where appropriate</li>
          <li>Feature engineering and data splitting</li>
        </ul>
      </div>
      ${topicCards([3,5,6,7])}
    `,
    supervised: topicCards([9,10,11,12,13,14,15]),
    unsupervised: topicCards([16,17,18]),
    lab: `
      <div class="content-card">
        <h3>Experiment with synthetic data</h3>
        <p>Select an algorithm, adjust its parameter and run the experiment. The plotted observations are generated in this browser for educational demonstration.</p>
        ${labMarkup()}
      </div>
    `,
    visualizations: `
      <div class="content-card">
        <h3>Visualization Gallery</h3>
        <p>Visualization helps interpret data distributions, model boundaries, clusters a

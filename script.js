'use strict';
const modules=[
{t:'Introduction to Machine Learning',group:'Foundations',lab:'intro',what:'Machine learning estimates a useful relationship from examples or discovers structure in unlabeled data. Supervised learning predicts a known target; unsupervised learning finds structure.',why:'Explicit rules are difficult to write for complex problems such as spam detection or demand prediction.',how:'Define the task, collect examples, choose a representation, train a model, validate it and interpret its output.',math:'X → fθ(X) → ŷ ;  θ* = arg minθ L(y, fθ(X))',where:'Classification: pass/fail. Regression: demand. Clustering: customer segments.',when:'Use ML when data contain learnable patterns; prefer explicit rules when they are reliable and sufficient.',experiment:'Switch between classification, regression and clustering. Increase noise and observe how the signal becomes harder to recover.',code:'from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=42)',q:'Which task predicts a numeric target?',opts:['Classification','Regression','Clustering'],ans:1},
{t:'Mathematical Foundations',group:'Foundations',lab:'math',what:'Vectors, matrices, geometry, statistics, probability and optimization form the mathematical language of machine learning.',why:'They explain how models measure similarity, estimate relationships and choose parameters.',how:'Represent samples as vectors; calculate distances, means, variances and covariance. Use eigenvectors for principal directions and loss minimization for learning.',math:'d(x,z)=√Σᵢ(xᵢ−zᵢ)² ;  μ=(1/n)Σᵢxᵢ ;  Σv=λv',where:'Distance in kNN and k-means; probability in Naive Bayes; eigenvectors in PCA.',when:'Choose a distance and scale appropriate to the units and geometry of your data.',experiment:'Drag the query point in 2D; change its coordinates in either view. Compare Euclidean and Manhattan distance.',code:'import numpy as np\nd = np.linalg.norm(x-z)\nC = np.cov(X, rowvar=False)\nvalues, vectors = np.linalg.eigh(C)',q:'What does an eigenvector of the covariance matrix represent?',opts:['A principal direction','A class label','A training sample count'],ans:0},
{t:'Data Representation',group:'Foundations',lab:'data',what:'A dataset is a collection of observations, each described by features. Rows are samples; columns are variables. A target vector contains supervised outputs.',why:'Real objects must be converted into numerical or otherwise machine-processable representations.',how:'Define an observation, identify features and target, assemble X, and inspect the feature space.',math:'X ∈ ℝⁿˣᵖ ; xᵢ=(xᵢ₁,…,xᵢₚ) ; y=(y₁,…,yₙ)',where:'Student data, customer records, sensor signals and image features.',when:'Keep target-derived information out of the input features.',experiment:'Change sample count and select the feature pair. In 3D inspect the third feature and compare projections.',code:'import pandas as pd\nX = df[["study_hours", "attendance", "assignments"]]\ny = df["result"]',q:'In a standard feature matrix, a row represents:',opts:['A feature','An observation','A hyperparameter'],ans:1},
{t:'Introduction to Scikit-learn',group:'Foundations',lab:'pipeline',what:'Scikit-learn provides a consistent interface for estimators and transformers.',why:'A consistent workflow lets students focus on learning behavior rather than different APIs.',how:'Split first, fit preprocessing and model on training data, transform held-out data, predict, evaluate. Pipelines help prevent leakage.',math:'Xtrain → fit(transformer, model) ; Xtest → transform → predict',where:'Classification, regression, clustering and preprocessing.',when:'Use a pipeline during cross-validation so preprocessing is fitted independently inside each fold.',experiment:'Advance through split, fit preprocessing, fit model and predict. Adjust the test fraction and observe the held-out samples.',code:'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\np = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))\np.fit(X_train, y_train)\ny_pred = p.predict(X_test)',q:'Which data should a scaler be fitted on?',opts:['All data including test data','Training data only','Test data only'],ans:1},
{t:'Data Acquisition & Web Scraping',group:'Data engineering',lab:'scrape',what:'Data may come from CSV, Excel, databases, APIs or websites. Scraping extracts structured information from HTML.',why:'Useful data are often published as tables rather than ready-made ML files.',how:'Inspect the page, retrieve permitted content, parse fields, validate types, and save a dataset. Prefer official APIs and respect policies and privacy.',math:'HTML → parse → records → DataFrame → feature matrix',where:'Public product catalogs, permitted research tables and public statistics.',when:'Only scrape when access and reuse are allowed; respect rate limits and copyright.',experiment:'Use the local simulated HTML table. Step through raw HTML, parsing, numeric conversion and plotting. No live website is contacted.',code:'import pandas as pd\nfrom io import StringIO\n# html is a permitted, locally obtained HTML string\ndf = pd.read_html(StringIO(html))[0]\nprint(df.head())',q:'When collecting web data, what should come first?',opts:['Bypassing rate limits','Checking permission and API availability','Collecting all personal data'],ans:1},
{t:'Data Wrangling & Preprocessing',group:'Data engineering',lab:'prep',what:'Preprocessing prepares raw data through cleaning, imputation, encoding and scaling.',why:'Missing values, incompatible units and invalid entries can distort learning.',how:'Inspect missingness and types, fit imputation and scaling on training data, encode categories consistently.',math:'z=(x−μ)/σ ;  x′=(x−min)/(max−min)',where:'Distance-sensitive algorithms including kNN, SVM and k-means.',when:'Scale when feature magnitudes distort distances; tree splits typically do not require scaling.',experiment:'Increase missingness and choose raw, mean-imputed, standardized or min-max data. Notice how relative feature geometry changes.',code:'from sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nprep = make_pipeline(SimpleImputer(strategy="mean"), StandardScaler())\nX_train = prep.fit_transform(X_train)\nX_test = prep.transform(X_test)',q:'Standardization uses:',opts:['Mean and standard deviation','Only class labels','Only maximum value'],ans:0},
{t:'Feature Engineering',group:'Data engineering',lab:'features',what:'Feature engineering transforms raw variables into useful representations. It includes selection, extraction and polynomial or text features.',why:'A better representation can make a difficult learning problem easier.',how:'Construct features using domain knowledge, test their benefit on validation data, and avoid using unavailable future information.',math:'φ(x₁,x₂)=(x₁,x₂,x₁²+x₂²)',where:'Radial features, categorical encoding, text vectorization and feature selection.',when:'Add features when they capture meaningful structure; avoid unnecessary complexity and leakage.',experiment:'Compare a linear model on two original features versus a radial engineered feature. The 3D view exposes the lifted geometry.',code:'import numpy as np\nX_new = np.c_[X, (X**2).sum(axis=1)]\nfrom sklearn.preprocessing import PolynomialFeatures\npoly = PolynomialFeatures(degree=2, include_bias=False)',q:'Why engineer a radial feature for concentric classes?',opts:['It creates a useful separating coordinate','It removes all labels','It guarantees zero test error'],ans:0},
{t:'Model Training & Validation',group:'Learning',lab:'validation',what:'Training estimates model parameters. Validation helps select settings. A separate test set estimates performance on unseen observations.',why:'A model can memorize training examples and fail to generalize.',how:'Split the data, fit on training samples, tune using validation or cross-validation, then evaluate once on the held-out test set.',math:'θ* = arg minθ L_train(θ) ; generalization assessed on unseen data',where:'Every supervised learning project and many unsupervised evaluation workflows.',when:'Use stratified splits for imbalanced classification when appropriate and time-based splits for temporal data.',experiment:'Change the training/test proportion and model complexity to explore the effect on performance.',code:'from sklearn.model_selection import train_test_split, cross_val_score\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nscores = cross_val_score(model, X_train, y_train, cv=5)',q:'Which data should be used for the final unbiased evaluation?',opts:['Training data','Held-out test data','Only the validation labels'],ans:1},
{t:'k-Nearest Neighbors (kNN)',group:'Supervised learning',lab:'knn',what:'kNN predicts a sample using the labels or values of its nearest training observations.',why:'It is intuitive and provides a useful baseline for local pattern recognition.',how:'Choose k, calculate distances, select nearest samples and vote for classification or average for regression.',math:'ŷ(x) = mode{yᵢ : xᵢ ∈ Nₖ(x)}',where:'Small-to-medium datasets, similarity search and simple classification tasks.',when:'Use when local similarity is meaningful and features are appropriately scaled.',experiment:'Change k, distance metric and query location. Observe how the predicted class region changes.',code:'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))\nmodel.fit(X_train, y_train)',q:'What usually happens when k is increased?',opts:['Prediction becomes less local','Training data disappear','The model becomes a tree'],ans:0},
{t:'Naive Bayes',group:'Supervised learning',lab:'nb',what:'Naive Bayes estimates class probabilities using Bayes’ theorem and a conditional-independence assumption between features.',why:'It is fast and can work well for high-dimensional text features.',how:'Estimate class priors and feature likelihoods, calculate posterior scores and select the most probable class.',math:'P(C|X) ∝ P(C) Πⱼ P(xⱼ|C)',where:'Text categorization, spam filtering and simple probabilistic classification.',when:'Use when its assumptions are reasonable enough for the task and a fast baseline is useful.',experiment:'Change class priors and inspect how posterior class scores change.',code:'from sklearn.naive_bayes import GaussianNB\nmodel = GaussianNB()\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)',q:'Which theorem is central to Naive Bayes?',opts:['Bayes’ theorem','Pythagorean theorem','Green’s theorem'],ans:0},{t:'Linear Regression',group:'Supervised learning',lab:'linear',what:'Linear regression estimates a linear relationship between input features and a continuous target.',why:'It provides an understandable baseline and quantifies associations under its assumptions.',how:'Estimate coefficients by minimizing squared prediction errors, then inspect residuals and evaluate on held-out data.',math:'ŷ = β₀ + β₁x₁ + … + βₚxₚ',where:'Demand estimation, price prediction and other numeric outcomes.',when:'Use when a linear approximation is useful; inspect residual patterns and influential observations.',experiment:'Change noise and model settings to observe the fitted regression line and prediction error.',code:'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)',q:'What type of target does linear regression predict?',opts:['A continuous numeric value','Only image pixels','A cluster identifier'],ans:0},
{t:'Logistic Regression',group:'Supervised learning',lab:'logistic',what:'Logistic regression models class probabilities using a logistic function applied to a linear combination of features.',why:'It is a strong, interpretable baseline for many classification tasks.',how:'Estimate coefficients using a likelihood-based objective, calculate probabilities and apply a decision threshold.',math:'P(y=1|x) = 1 / (1 + e⁻⁽ᵝ⁰⁺ᵝᵀˣ⁾)',where:'Binary classification such as churn prediction and risk flagging.',when:'Use when a linear decision boundary is a reasonable starting point and probability estimates are useful.',experiment:'Change the classification threshold and inspect how predicted classes and errors change.',code:'from sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression(max_iter=1000)\nmodel.fit(X_train, y_train)\nprobabilities = model.predict_proba(X_test)[:, 1]',q:'Which function maps logistic regression scores to probabilities?',opts:['Sigmoid','ReLU only','Square root'],ans:0},
{t:'Support Vector Machines',group:'Supervised learning',lab:'svm',what:'An SVM seeks a decision boundary with a large margin between classes. Kernel methods can represent nonlinear boundaries.',why:'Margin-based learning can perform well in high-dimensional feature spaces.',how:'Choose a kernel and regularization setting, fit the model and evaluate the boundary on unseen data.',math:'min(w,b,ξ) ½||w||² + CΣᵢξᵢ subject to yᵢ(wᵀφ(xᵢ)+b) ≥ 1−ξᵢ',where:'Text classification, image-feature classification and other structured feature tasks.',when:'Use when margin separation is useful; scale features and tune kernel parameters carefully.',experiment:'Change C, kernel and noise to observe the margin and decision boundary.',code:'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nmodel = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=1.0))\nmodel.fit(X_train, y_train)',q:'What does the margin describe in an SVM?',opts:['Distance from boundary to closest training points','Number of classes only','Number of missing values'],ans:0},
{t:'Decision Trees',group:'Supervised learning',lab:'tree',what:'A tree recursively partitions data using feature-based rules to predict a class or numeric value.',why:'Its rule structure can be easier to explain than many complex models.',how:'Select splits that reduce impurity or prediction error, continue until a stopping condition and predict from a leaf.',math:'Gini = 1 − Σₖ pₖ²',where:'Rule-based classification, tabular prediction and exploratory decision support.',when:'Use when nonlinear feature interactions and readable rules are valuable; control depth to reduce overfitting.',experiment:'Change tree depth and observe how the partition becomes more or less complex.',code:'from sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=4, random_state=42)\nmodel.fit(X_train, y_train)',q:'What is a leaf node?',opts:['A final prediction node','A feature scaling method','A data source'],ans:0},
{t:'Random Forests',group:'Supervised learning',lab:'forest',what:'A random forest combines predictions from many decision trees trained with bootstrap samples and randomized feature subsets.',why:'Ensembling can reduce the variance of a single tree and improve predictive stability.',how:'Generate bootstrap samples, train diverse trees, then aggregate their predictions by voting or averaging.',math:'ŷ = mode{T₁(x), T₂(x), …, Tₘ(x)}',where:'Tabular classification and regression, including operational risk and demand prediction.',when:'Use as a strong tabular baseline; assess interpretability, calibration and data leakage.',experiment:'Change the number and depth of trees and observe the ensemble result.',code:'from sklearn.ensemble import RandomForestClassifier\nmodel = RandomForestClassifier(n_estimators=200, max_depth=6, random_state=42)\nmodel.fit(X_train, y_train)',q:'How does a random forest combine classification trees?',opts:['Majority vote','One tree is always selected manually','By deleting all trees'],ans:0},
{t:'Principal Component Analysis',group:'Unsupervised learning',lab:'pca',what:'PCA finds orthogonal directions that capture decreasing amounts of variance in the data.',why:'It can reduce dimensionality, support visualization and reveal dominant variation.',how:'Center and scale when appropriate, calculate covariance structure, find principal directions and project observations.',math:'Σvⱼ = λⱼvⱼ ;  Z = XW',where:'Dimensionality reduction, exploratory analysis and visualization.',when:'Use when a lower-dimensional representation is useful; remember that high variance is not always high predictive value.',experiment:'Change the number of components and compare the projected representation.',code:'from sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\npca = make_pipeline(StandardScaler(), PCA(n_components=2))\nZ = pca.fit_transform(X)',q:'What does PCA primarily preserve?',opts:['Directions of high variance','Original class labels','Missing values'],ans:0},
{t:'Manifold Learning',group:'Unsupervised learning',lab:'manifold',what:'Manifold learning explores nonlinear low-dimensional structure embedded in higher-dimensional data.',why:'Some datasets have complex shapes that cannot be represented well by simple linear projections.',how:'Construct neighbourhood relationships and seek a lower-dimensional representation that preserves selected local or global structure.',math:'X ∈ ℝⁿˣᵖ → Z ∈ ℝⁿˣᵈ, d < p',where:'Exploratory visualization of images, biological measurements and complex feature spaces.',when:'Use for exploratory structure; embeddings can depend on settings and should not automatically be treated as predictive features.',experiment:'Compare MDS, Isomap and LLE embeddings and inspect how neighbourhood settings change the result.',code:'from sklearn.manifold import MDS, Isomap, LocallyLinearEmbedding\nZ_mds = MDS(n_components=2, random_state=42).fit_transform(X)\nZ_iso = Isomap(n_components=2).fit_transform(X)\nZ_lle = LocallyLinearEmbedding(n_components=2).fit_transform(X)',q:'Which method uses neighbourhood relationships to estimate manifold structure?',opts:['Isomap','Linear regression','Naive Bayes'],ans:0},
{t:'k-Means Clustering',group:'Unsupervised learning',lab:'kmeans',what:'k-means partitions observations into k clusters by minimizing within-cluster squared distances to centroids.',why:'It provides a simple way to explore groups when labels are not available.',how:'Initialize centroids, assign each point to its nearest centroid, update centroids and repeat until convergence.',math:'J = Σᵢ Σⱼ rᵢⱼ ||xᵢ − μⱼ||²',where:'Exploratory segmentation, grouping and summarizing numeric observations.',when:'Use for roughly compact clusters; scale features and examine sensitivity to initialization and k.',experiment:'Change k, initialization and cluster spread. Observe centroid movement and cluster assignments.',code:'from sklearn.cluster import KMeans\nmodel = KMeans(n_clusters=3, n_init=10, random_state=42)\nlabels = model.fit_predict(X)',q:'What does k represent in k-means?',opts:['Number of clusters','Number of features','Number of training epochs'],ans:0},
{t:'Face Detection Pipeline',group:'Integrated application',lab:'face',what:'A face detection pipeline locates face-like regions in an image. Detection is different from identifying a person.',why:'It demonstrates a complete computer-vision workflow from image input to detected regions.',how:'Acquire an appropriately licensed image, preprocess it, run a permitted detector, inspect bounding boxes and evaluate detection quality.',math:'IoU = Area(Bpred ∩ Btrue) / Area(Bpred ∪ Btrue)',where:'Photo organization, camera interfaces and accessibility-oriented image analysis.',when:'Use only with suitable consent, privacy safeguards and an appropriate dataset; do not infer identity from detection.',experiment:'Explore a schematic, synthetic face-detection pipeline and adjust its detection threshold.',code:'import cv2\nimage = cv2.imread("image.jpg")\ngray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)\n# Apply a permitted face detector to the grayscale image.',q:'What does a bounding box represent?',opts:['The location of a detected region','A class probability formula','A training split'],ans:0}
];const palette=['#55e6cb','#f28cb1','#78a7ff','#f8c97c','#bda1ff','#ff9970'];
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const avg=a=>a.reduce((s,x)=>s+x,0)/Math.max(1,a.length);
const dist=(a,b,p=2)=>p===1?a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0):Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
const sig=z=>1/(1+Math.exp(-clamp(z,-40,40)));
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);

function rng(seed){
 let s=seed>>>0;
 return()=>((s=(Math.imul(1664525,s)+1013904223)>>>0)/4294967296);
}
function norm(r){
 return Math.sqrt(-2*Math.log(Math.max(r(),1e-9)))*Math.cos(2*Math.PI*r());
}
function esc(s){
 return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

let completed=new Set();
try{
 completed=new Set(JSON.parse(localStorage.getItem('math461-completed')||'[]'));
}catch(e){}

let idx=-1,S=null,frame=null,canvas=null,ctx=null,W=0,H=0;
let observer=null;

const settings={
 intro:[['task','Learning task',['Classification','Regression','Clustering']],['noise','Noise',0,1.2,.05,.25]],
 math:[['metric','Distance',['Euclidean','Manhattan']],['qx','Query x',-3,3,.1,.5],['qy','Query y',-3,3,.1,.3]],
 data:[['n','Samples',10,100,5,50],['pair','Feature pair',['Feature 1 / 2','Feature 1 / 3','Feature 2 / 3']]],
 pipeline:[['test','Test fraction',.1,.5,.05,.25]],
 scrape:[['n','Rows',5,40,5,20]],
 prep:[['missing','Missing fraction',0,.6,.05,.2],['transform','Transformation',['Raw','Mean imputation','Standardization','Min-max']]],
 features:[['lift','Representation',['Original features','Radial feature']],['noise','Noise',0,1,.05,.2]],
 validation:[['degree','Polynomial degree',1,12,1,3],['noise','Noise',0,1.5,.05,.5],['n','Training samples',15,90,5,35]],
 knn:[['k','Neighbors k',1,21,2,5],['metric','Distance',['Euclidean','Manhattan']],['noise','Noise',0,1.2,.05,.35],['qx','Query x',-3,3,.1,.1],['qy','Query y',-3,3,.1,.1]],
 nb:[['prior','Prior P(class 1)',.05,.95,.05,.5],['noise','Noise',0,1.2,.05,.35],['qx','Query x',-3,3,.1,.2],['qy','Query y',-3,3,.1,.2]],
 linear:[['rate','Learning rate',.01,.3,.01,.08],['noise','Noise',0,1.5,.05,.35]],
 logistic:[['rate','Learning rate',.02,.5,.02,.2],['threshold','Probability threshold',.1,.9,.05,.5],['noise','Noise',0,1.2,.05,.35]],
 svm:[['C','Penalty C',.1,8,.1,2],['lift','Feature map',['Linear','Radial lift']],['noise','Noise',0,1,.05,.3]],
 tree:[['depth','Maximum depth',1,6,1,3],['criterion','Criterion',['Gini','Entropy']],['noise','Noise',0,1.2,.05,.3]],
 forest:[['trees','Number of trees',1,25,1,12],['depth','Maximum depth',1,6,1,4],['noise','Noise',0,1.2,.05,.35]],
 pca:[['corr','Correlation strength',0,1,.05,.8],['components','Components',1,2,1,1]],
 manifold:[['method','Embedding',['MDS','Isomap','LLE']],['neighbors','Neighbors',4,16,1,8]],
 kmeans:[['k','Clusters k',2,6,1,3],['noise','Noise',0,1.3,.05,.35]],
 face:[['threshold','Detection threshold',.05,.95,.05,.65],['window','Window size',2,5,1,3]]
};

function nav(){
 $('nav').innerHTML='<button data-nav="-1" class="'+(idx===-1?'active':'')+'">⌂ Course overview</button>'+
 modules.map((m,i)=>`<button data-nav="${i}" class="${i===idx?'active':''}"><small>${String(i+1).padStart(2,'0')}</small>${esc(m.t)} ${completed.has(i)?'✓':''}</button>`).join('');
 $('bar').style.width=completed.size/19*100+'%';
 $('progressText').textContent=completed.size+' / 19 modules completed';
 $('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>openModule(+b.dataset.nav));
}

function home(){
 return `<section class="hero">
 <div class="eyebrow">Interactive undergraduate learning laboratory</div>
 <h1>From data to learning.<br>From learning to decisions.</h1>
 <p>Explore classical machine learning through mathematics, computation, experimentation and interpretation. Build intuition by changing parameters, stepping through algorithms and rotating feature spaces in 3D.</p>
 <button class="primary" data-go="0">Start learning →</button>
 <span class="tag">19 modules</span><span class="tag">Offline-ready</span>
 </section>
 <div class="cards">
 <div class="card"><div class="n">19</div>Teaching modules<p>Foundations to integrated applications.</p></div>
 <div class="card"><div class="n">2D + 3D</div>Visual laboratories<p>Rotate, investigate, compare and experiment.</p></div>
 <div class="card"><div class="n">19</div>Knowledge checks<p>Practice and track module completion.</p></div>
 </div>
 <section class="section">
 <h2>Explore the course</h2>
 <p class="muted">Select any module. Each includes the concept, mathematical model, a live laboratory, a Python example, a what-if challenge and a knowledge check.</p>
 <div class="modulegrid">${modules.map((m,i)=>`<button data-go="${i}"><small>${String(i+1).padStart(2,'0')} · ${esc(m.group)}</small>${esc(m.t)}<span>${esc(m.what.slice(0,100))}${m.what.length>100?'…':''}</span></button>`).join('')}</div>
 </section>
 <section class="card section">
 <h2>Semester project workbench</h2>
 <p>Choose a real problem: customer churn, segmentation, student performance, inventory demand, house prices, fraud, disease classification, employee attrition, spam, news, sentiment or web analytics.</p>
 <div class="formula">Problem → Data → EDA → Preprocessing → Model → Validation → Interpretation → Decision</div>
 <p>Suggested datasets: Iris, Wine, Breast Cancer Wisconsin, Digits, Diabetes, California Housing, 20 Newsgroups, UCI and permitted public web data. Use GitHub to reproduce projects and Hugging Face to explore datasets and model cards.</p>
 <p>Deliverables: problem statement, source and permission, feature and target definitions, baseline, reproducible notebook, honest held-out results, interpretation and limitations.</p>
 </section>`;
}

function openModule(i){
 stop();
 if(observer)observer.disconnect();
 idx=i;
 nav();
 $('crumb').textContent=i<0?'COURSE HOME':`MODULE ${i+1} / 19 · ${modules[i].group.toUpperCase()}`;
 if(i<0){
  $('content').innerHTML=home();
  $('content').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>openModule(+b.dataset.go));
  location.hash='home';
  return;
 }
 const m=modules[i];
 $('content').innerHTML=`<section class="hero">
 <div class="eyebrow">Module ${String(i+1).padStart(2,'0')} · ${esc(m.group)}</div>
 <h1>${esc(m.t)}</h1><p>${esc(m.what)}</p>
 <span class="tag">Concept</span><span class="tag">Mathematics</span><span class="tag">Interactive experiment</span>
 </section>
 <div class="lesson">
 <div class="card"><h3>Why study it?</h3><p>${esc(m.why)}</p></div>
 <div class="card"><h3>How does it work?</h3><p>${esc(m.how)}</p></div>
 <div class="card"><h3>Where is it applied?</h3><p>${esc(m.where)}</p></div>
 <div class="card"><h3>When should we use it?</h3><p>${esc(m.when)}</p></div>
 </div>
 <section class="section"><h2>Mathematical model</h2><div class="formula">${esc(m.math)}</div></section>
 <section class="section"><div class="lab">
 <div class="labhead"><div><div class="eyebrow">Live computational laboratory</div><h3 style="margin:4px 0 0">${esc(m.t)} experiment</h3></div>
 <div class="btnrow"><button id="v2" class="active">2D view</button><button id="v3">3D view</button></div></div>
 <div class="labgrid"><div class="plotbox">
 <canvas id="canvas" aria-label="Interactive plot of synthetic data"></canvas>
 <div class="plotnote" id="plotnote">2D: inspect coordinates and model behavior. 3D: drag to rotate, scroll to zoom.</div>
 <div class="btnrow" style="padding:4px 8px"><span class="pill"><i class="dot" style="background:#55e6cb"></i>Data / class 0</span><span class="pill"><i class="dot" style="background:#f28cb1"></i>Class 1 / contrast</span><span class="pill"><i class="dot" style="background:#f8c97c"></i>Query / model</span></div>
 </div><div class="controls" id="controls"></div></div></div></section>
 <div id="extra"></div>
 <section class="card section"><div class="eyebrow">What-if scenario</div><h2>Experiment and explain</h2><p>${esc(m.experiment)}</p>
 <p><strong>Student task:</strong> record the initial parameter values and metrics, change one variable, observe the result, then write a mathematical explanation. Repeat in 3D and compare the representation.</p></section>
 <section class="card section"><h2>Python implementation</h2>
 <p class="muted">Illustrative code for a local Python notebook; provide the required input arrays or dataset before running. The browser laboratory runs its own JavaScript implementation.</p>
 <pre class="code">${esc(m.code)}</pre><button id="copy">Copy Python example</button><span id="copyStatus" class="muted" role="status"></span></section>
 <section class="card section quiz"><div class="eyebrow">Knowledge check</div><h2>${esc(m.q)}</h2>
 <div id="answers">${m.opts.map((o,j)=>`<button data-answer="${j}">${esc(o)}</button>`).join('')}</div>
 <p id="feedback" role="status" class="muted">Select an answer.</p>
 <button class="primary" id="complete">${completed.has(i)?'✓ Completed — mark incomplete':'Mark module complete'}</button></section>
 <div class="btnrow"><button id="prev">← Previous</button><button class="primary" id="next">Next module →</button></div>`;
 $('prev').onclick=()=>openModule(i-1);
 $('next').onclick=()=>openModule(i===18?-1:i+1);
 $('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(m.code);$('copyStatus').textContent=' Copied.'}
  catch(e){$('copyStatus').textContent=' Select and copy the code manually.'}
 };
 $('answers').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  const a=+b.dataset.answer;
  $('answers').querySelectorAll('button').forEach(c=>c.className='');
  b.className=a===m.ans?'correct':'wrong';
  $('feedback').textContent=a===m.ans?'Correct. Explain the reasoning in your own words.':'Not quite. Review the mathematical model and try again.';
 });
 $('complete').onclick=()=>{
  completed.has(i)?completed.delete(i):completed.add(i);
  try{localStorage.setItem('math461-completed',JSON.stringify([...completed]))}catch(e){}
  $('complete').textContent=completed.has(i)?'✓ Completed — mark incomplete':'Mark module complete';
  nav();
 };
 location.hash='module-'+(i+1);
 initLab(m.lab);
 window.scrollTo({top:0,behavior:'instant'});
}/* ==========================================
   INTERACTIVE LABORATORY
   ========================================== */

function initLab(lab){
    const params={};

    for(const item of settings[lab]){
        params[item[0]]=Array.isArray(item[2])?item[2][0]:item[5];
    }

    S={
        lab,
        p:params,
        seed:42,
        dim:2,
        az:0.65,
        el:0.42,
        zoom:1,
        step:0,
        run:false,
        data:[],
        result:[],
        centers:[]
    };

    canvas=$('canvas');
    ctx=canvas.getContext('2d');

    $('controls').innerHTML=settings[lab].map(item=>{
        const [key,label,min,max,step,value]=item;

        if(Array.isArray(min)){
            return `
            <div class="control">
                <label for="p_${key}">${label}</label>
                <select id="p_${key}">
                    ${min.map(v=>`<option>${esc(v)}</option>`).join('')}
                </select>
            </div>`;
        }

        return `
        <div class="control">
            <label for="p_${key}">
                ${label}
                <output id="o_${key}">${value}</output>
            </label>
            <input id="p_${key}"
                type="range"
                min="${min}"
                max="${max}"
                step="${step}"
                value="${value}">
        </div>`;
    }).join('')+`
    <div class="btnrow">
        <button class="primary" id="play">▶ Animate</button>
        <button id="step">Step</button>
        <button id="reset">Reset</button>
        <button id="new">New data</button>
    </div>
    <div class="metric" id="metric" aria-live="polite"></div>`;

    for(const item of settings[lab]){
        const key=item[0];
        const input=$('p_'+key);

        input.oninput=()=>{
            S.p[key]=Array.isArray(item[2])
                ?input.value
                :Number(input.value);

            const output=$('o_'+key);
            if(output)output.textContent=S.p[key];

            resetModel();
        };
    }

    $('v2').onclick=()=>view(2);
    $('v3').onclick=()=>view(3);

    $('play').onclick=()=>{
        S.run?stop():play();
    };

    $('step').onclick=()=>{
        stop();
        advance();
        draw();
    };

    $('reset').onclick=resetModel;

    $('new').onclick=()=>{
        S.seed+=17;
        resetModel();
    };

    let drag=null;

    canvas.addEventListener('pointerdown',e=>{
        drag={x:e.clientX,y:e.clientY};
        canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove',e=>{
        if(!drag)return;

        if(S.dim===3){
            S.az+=(e.clientX-drag.x)*0.009;
            S.el=clamp(
                S.el+(e.clientY-drag.y)*0.009,
                -1.35,1.35
            );
            draw();
        }

        drag={x:e.clientX,y:e.clientY};
    });

    canvas.addEventListener('pointerup',()=>drag=null);
    canvas.addEventListener('pointercancel',()=>drag=null);

    canvas.addEventListener('wheel',e=>{
        if(S.dim===3){
            e.preventDefault();
            S.zoom=clamp(
                S.zoom*Math.exp(-e.deltaY*0.001),
                0.5,2.4
            );
            draw();
        }
    },{passive:false});

    window.addEventListener('resize',()=>{
        resize();
        draw();
    });

    resetModel();
    resize();
    draw();
}

function view(d){
    S.dim=d;

    $('v2').className=d===2?'active':'';
    $('v3').className=d===3?'active':'';

    draw();
}

function resize(){
    if(!canvas)return;

    const rect=canvas.getBoundingClientRect();
    const ratio=Math.min(window.devicePixelRatio||1,2);

    W=rect.width;
    H=rect.height;

    canvas.width=Math.round(W*ratio);
    canvas.height=Math.round(H*ratio);

    ctx.setTransform(ratio,0,0,ratio,0,0);
}

function stop(){
    if(frame!==null){
        clearInterval(frame);
        frame=null;
    }

    if(S)S.run=false;

    if($('play'))$('play').textContent='▶ Animate';
}

function play(){
    if(!S)return;

    S.run=true;
    $('play').textContent='⏸ Pause';

    frame=setInterval(()=>{
        advance();

        if(S.dim===3)S.az+=0.035;

        draw();

        if(S.step>=100)stop();
    },180);
}

function limit(){
    return 100;
}

function resetModel(){
    stop();

    S.step=0;
    compute();
    draw();
}

/* ==========================================
   SYNTHETIC DATA GENERATION
   ========================================== */

function gen(type,n=80,noise=0.35){
    const random=rng(S.seed);
    const data=[];

    for(let i=0;i<n;i++){
        let c=i%2;
        let x,y,z;

        if(type==='linear'){
            x=(random()-.5)*5;
            y=(random()-.5)*5;
            z=.65*x-.48*y+noise*norm(random);
            c=z>0?1:0;
        }

        else if(type==='circle'){
            const angle=random()*Math.PI*2;
            const radius=(c?2.05:.8)+noise*.4*norm(random);

            x=radius*Math.cos(angle);
            y=radius*Math.sin(angle);
            z=(x*x+y*y)/2-1.5;
        }

        else if(type==='clusters'){
            c=i%3;

            const angle=c*2*Math.PI/3;

            x=1.65*Math.cos(angle)+noise*norm(random);
            y=1.65*Math.sin(angle)+noise*norm(random);
            z=(c-1)*.75+noise*norm(random);
        }

        else if(type==='xor'){
            x=(random()-.5)*5;
            y=(random()-.5)*5;

            c=+(x*y+noise*norm(random)>0);
            z=.3*x+.45*y+noise*norm(random);
        }

        else{
            x=(c?1:-1)+(.38+noise*.5)*norm(random);
            y=(c?.65:-.65)+(.45+noise*.6)*norm(random);
            z=.6*x-.25*y+noise*norm(random);
        }

        data.push({x,y,z,c});
    }

    return data;
}

function compute(){
    const p=S.p;
    const lab=S.lab;

    let type='binary';

    if(lab==='intro'){
        if(p.task==='Regression')type='linear';
        if(p.task==='Clustering')type='clusters';
    }

    if(lab==='linear')type='linear';

    if(lab==='features'||lab==='svm')type='circle';

    if(lab==='tree'||lab==='forest')type='xor';

    if(lab==='kmeans')type='clusters';

    const count=lab==='data'||lab==='scrape'
        ?p.n||50
        :80;

    S.data=gen(type,count,p.noise??0.35);

    if(lab==='prep'){
        const random=rng(S.seed+100);
        S.data.forEach(point=>{
            point.missing=random()<p.missing;
        });
    }

    S.centers=[];
    S.labels=[];
    S.loss=[];
    S.result=[];

    calculateModel();
}

function calculateModel(){
    const lab=S.lab;
    const data=S.data;

    if(!data.length)return;

    if(lab==='kmeans'){
        runKMeans();
        return;
    }

    if(lab==='linear'){
        runLinearRegression();
        return;
    }

    if(lab==='knn'){
        runKNN();
        return;
    }

    if(lab==='logistic'||lab==='svm'){
        runClassification();
        return;
    }

    if(lab==='tree'||lab==='forest'){
        runTreeSimulation();
        return;
    }

    if(lab==='pca'){
        runPCA();
        return;
    }

    if(lab==='manifold'){
        runManifoldPreview();
        return;
    }

    S.result=data.map(o=>({...o}));
}

/* ==========================================
   MODEL SIMULATIONS
   ========================================== */

function runKNN(){
    const k=S.p.k||5;

    S.result=S.data.map(point=>{
        const nearest=S.data
            .map(other=>({
                distance:dist(arr(point),arr(other)),
                label:other.c
            }))
            .sort((a,b)=>a.distance-b.distance)
            .slice(1,k+1);

        const votes=nearest.reduce((sum,item)=>sum+item.label,0);

        return {
            ...point,
            predicted:votes>=nearest.length/2?1:0
        };
    });
}

function runLinearRegression(){
    const data=S.data;

    const meanX=avg(data.map(o=>o.x));
    const meanY=avg(data.map(o=>o.z));

    let numerator=0;
    let denominator=0;

    data.forEach(o=>{
        numerator+=(o.x-meanX)*(o.z-meanY);
        denominator+=(o.x-meanX)**2;
    });

    const slope=numerator/(denominator||1);
    const intercept=meanY-slope*meanX;

    S.regression={slope,intercept};

    S.result=data.map(o=>({
        ...o,
        predicted:intercept+slope*o.x
    }));
}

function runClassification(){
    const data=S.data;

    const mean0=avg(data.filter(o=>o.c===0).map(o=>o.x));
    const mean1=avg(data.filter(o=>o.c===1).map(o=>o.x));

    S.classMeans=[mean0,mean1];

    S.result=data.map(o=>{
        const d0=Math.abs(o.x-mean0);
        const d1=Math.abs(o.x-mean1);

        return {
            ...o,
            predicted:d1<d0?1:0
        };
    });
}

function runTreeSimulation(){
    const threshold=avg(S.data.map(o=>o.x));

    S.treeThreshold=threshold;

    S.result=S.data.map(o=>({
        ...o,
        predicted:o.x>threshold?1:0
    }));
}

function runKMeans(){
    const k=S.p.k||3;
    const random=rng(S.seed+9);

    S.centers=Array.from({length:k},()=>{
        const point=S.data[Math.floor(random()*S.data.length)];
        return [point.x,point.y,point.z];
    });

    for(let iteration=0;iteration<10;iteration++){
        const groups=S.centers.map(()=>[]);

        S.data.forEach(point=>{
            const distances=S.centers.map(center=>
                dist(arr(point,3),center)
            );

            const nearest=distances.indexOf(Math.min(...distances));

            groups[nearest].push(point);
        });

        S.centers=S.centers.map((center,index)=>{
            const group=groups[index];

            if(!group.length)return center;

            return [
                avg(group.map(o=>o.x)),
                avg(group.map(o=>o.y)),
                avg(group.map(o=>o.z))
            ];
        });
    }

    S.labels=S.data.map(point=>{
        const distances=S.centers.map(center=>
            dist(arr(point,3),center)
        );

        return distances.indexOf(Math.min(...distances));
    });
}

function runPCA(){
    const means=[
        avg(S.data.map(o=>o.x)),
        avg(S.data.map(o=>o.y)),
        avg(S.data.map(o=>o.z))
    ];

    S.mean=means;

    S.result=S.data.map(o=>({
        ...o,
        x:o.x-means[0],
        y:o.y-means[1],
        z:o.z-means[2]
    }));
}

function runManifoldPreview(){
    S.result=S.data.map((o,index)=>({
        ...o,
        x:2.5*Math.cos(index/8),
        y:2.5*Math.sin(index/8),
        z:o.z
    }));
}

/* ==========================================
   ANIMATION
   ========================================== */

function advance(){
    if(!S)return;

    S.step++;

    if(S.lab==='kmeans'){
        runKMeans();
    }

    if(S.lab==='linear'){
        runLinearRegression();
    }

    if(S.lab==='knn'){
        runKNN();
    }

    draw();
}

/* ==========================================
   CANVAS PROJECTION
   ========================================== */

function project(x,y,z=0){
    const scale=Math.min((W-60)/7,(H-60)/7)*S.zoom;

    if(S.dim===2){
        return [
            W/2+x*scale,
            H/2-y*scale
        ];
    }

    const ca=Math.cos(S.az);
    const sa=Math.sin(S.az);
    const ce=Math.cos(S.el);
    const se=Math.sin(S.el);

    const rx=x*ca-y*sa;
    const ry=x*sa+y*ca;

    return [
        W/2+rx*scale,
        H/2-(ry*ce-z*se)*scale
    ];
}

function axes(){
    ctx.strokeStyle='#405b72';
    ctx.lineWidth=1;

    const center=project(0,0,0);

    ctx.beginPath();
    ctx.moveTo(25,center[1]);
    ctx.lineTo(W-25,center[1]);
    ctx.moveTo(center[0],20);
    ctx.lineTo(center[0],H-20);
    ctx.stroke();
}

function point(position,color,radius=5,border='#fff'){
    const p=project(...position);

    ctx.beginPath();
    ctx.arc(p[0],p[1],radius,0,Math.PI*2);

    ctx.fillStyle=color;
    ctx.fill();

    ctx.strokeStyle=border;
    ctx.lineWidth=1;
    ctx.stroke();
}

function line(a,b,color='#405b72',width=1){
    const A=project(...a);
    const B=project(...b);

    ctx.beginPath();
    ctx.moveTo(A[0],A[1]);
    ctx.lineTo(B[0],B[1]);

    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.stroke();
}

function scatter(data){
    data.forEach(o=>{
        const color=palette[o.c%palette.length];

        point(
            [o.x,o.y,S.dim===3?o.z:0],
            color,
            5
        );
    });
}

/* ==========================================
   METRICS AND DISPLAY
   ========================================== */

function fmt(value){
    return Number.isFinite(value)
        ?value.toFixed(3)
        :'—';
}

function metric(title,details){
    $('metric').innerHTML=`
        <strong>${esc(title)}</strong>
        ${details.map(item=>`<p>${esc(item)}</p>`).join('')}
    `;
}

function draw(){
    if(!S||!canvas||!ctx||!W||!H)return;

    ctx.clearRect(0,0,W,H);

    ctx.fillStyle='#091727';
    ctx.fillRect(0,0,W,H);

    axes();

    if(S.lab==='kmeans'){
        S.data.forEach((o,i)=>{
            point(
                [o.x,o.y,S.dim===3?o.z:0],
                palette[S.labels[i]||0],
                5
            );
        });

        S.centers.forEach((center,index)=>{
            point(center,palette[index],10,'#ffffff');
        });
    }

    else if(S.lab==='linear'){
        scatter(S.data);

        if(S.regression){
            const m=S.regression.slope;
            const b=S.regression.intercept;

            line(
                [-3,m*-3+b,0],
                [3,m*3+b,0],
                '#f8c97c',
                3
            );
        }
    }

    else{
        scatter(S.result.length?S.result:S.data);
    }

    let details=[
        `Algorithm: ${S.lab}`,
        `Samples: ${S.data.length}`,
        `Experiment step: ${S.step}`,
        `View: ${S.dim}D`,
        `Noise: ${S.p.noise??'Not applicable'}`
    ];

    if(S.lab==='linear'&&S.regression){
        details.push(
            `Slope: ${fmt(S.regression.slope)}`,
            `Intercept: ${fmt(S.regression.intercept)}`
        );
    }

    if(S.lab==='kmeans'){
        details.push(`Clusters: ${S.centers.length}`);
    }

    metric('Live experiment',details);

    $('plotnote').textContent=
        S.dim===2
        ?'2D feature-space visualization. Change parameters to recalculate the experiment.'
        :'3D projection. Drag to rotate and scroll to zoom.';
}

/* ==========================================
   INITIALIZATION
   ========================================== */

$('toggleNav').onclick=()=>{
    $('nav').classList.toggle('open');
};

$('homeBtn').onclick=()=>{
    openModule(-1);
    window.scrollTo(0,0);
};

const start=location.hash.match(/^#module-(\d+)$/);

openModule(
    start
    ?clamp(+start[1]-1,0,18)
    :-1
);

window.addEventListener('hashchange',()=>{
    const match=location.hash.match(/^#module-(\d+)$/);

    const next=match
        ?clamp(+match[1]-1,0,18)
        :-1;

    if(next!==idx){
        openModule(next);
    }
});

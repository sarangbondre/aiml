/* Assignment coach v2: guided, step-by-step walkthroughs.
   Each step asks for one line of working, offers a hint, and a self-check you can test your line against.
   Your lines are saved in this browser only. Nothing here is a ready-made answer. */
(function () {
  const LA9 = {
    key: 'LA-A9', title: 'Linear Algebra · Assignment 9', due: 'Due Sat 28 Nov, 11:00 IST. Submit 1 hour before the live session.',
    intro: 'Topics: determinants (lesson 18) and eigenvalues (lesson 19), plus null space (lesson 12) and projection (lesson 13). Work each step on paper, type your line below it, then use the self-check.',
    qs: [
      { q: 'Q1 · Hadamard matrix', marks: 3, steps: [
        { ask: '(a) Write entry (i, j) of HᵀH using the columns h₁ … hₙ.', hint: 'Entry (i, j) of AᵀB is column i of A dotted with column j of B. Here A = B = H.', check: 'Your answer has a dot product of two columns, and the indices are i and j.' },
        { ask: '(b) Step 1: what is hᵢ · hᵢ? Each entry of hᵢ is +1 or −1, and there are n entries.', hint: 'Square each entry first: (+1)² and (−1)² are both the same number. Then add n of them.', check: 'Your answer depends only on n, not on the signs.' },
        { ask: '(b) Step 2: what is hᵢ · hⱼ for i ≠ j?', hint: 'The question says the columns are orthogonal. What is the dot product of orthogonal vectors?', check: 'One number, and it is the same for every pair i ≠ j.' },
        { ask: '(b) Step 3: put the diagonal and off-diagonal entries together and name the matrix.', hint: 'A matrix with the same number c on the diagonal and zeros elsewhere is c times which matrix?', check: 'It matches the form the question asks you to show.' },
        { ask: '(c) Take the determinant of both sides of (b). Use det(Hᵀ) = det(H) and det(AB) = det(A)·det(B) on the left, and det(cI) for an n×n identity on the right.', hint: 'det(cI) for n×n is c multiplied by itself n times. Then solve det(H)² = … for det(H).', check: 'Test it on the 2×2 Hadamard [[1, 1], [1, −1]]: its determinant is −2. Does your formula give ±2 for n = 2?' }
      ]},
      { q: 'Q2 · 3×3 Vandermonde determinant', marks: 3, steps: [
        { ask: 'Step 1: subtract row 1 from row 2, and row 1 from row 3. Write the new matrix.', hint: 'Row 2 becomes [0, b − a, b² − a²]. Do the same for row 3 with c.', check: 'Column 1 is now 1, 0, 0. The determinant has not changed.' },
        { ask: 'Step 2: factor b² − a² and c² − a².', hint: 'Difference of squares: x² − y² = (x − y)(x + y).', check: 'Row 2 is now (b − a)·[0, 1, b + a].' },
        { ask: 'Step 3: subtract a multiple of row 2 from row 3 to make the middle entry of row 3 zero. Which multiple?', hint: 'Row 3 middle entry is c − a, row 2 middle entry is b − a. Divide one by the other, valid because a ≠ b.', check: 'Row 3 is now [0, 0, something]. Simplify that something: it should factor to give (c − b)(c − a).' },
        { ask: 'Step 4: the matrix is upper triangular. Multiply the diagonal.', hint: 'det of a triangular matrix = product of its diagonal entries.', check: 'Plug in a = 1, b = 2, c = 3: the matrix [[1,1,1],[1,2,4],[1,3,9]] has determinant 2. Does your product give 2?' }
      ]},
      { q: 'Q3 · Projection with non-zero determinant', marks: 1, steps: [
        { ask: 'Write the property that every projection matrix P satisfies.', hint: 'Projecting twice is the same as projecting once.', check: 'It is an equation involving P² and P.' },
        { ask: 'det(P) ≠ 0 tells you what about P? Use it on your equation.', hint: 'Non-zero determinant means P⁻¹ exists. Multiply both sides by P⁻¹.', check: 'Similar case: if B² = 2B and B is invertible, the same move gives B = 2I.' }
      ]},
      { q: 'Q4 · Eigenspace and rank n − 1', marks: 3, steps: [
        { ask: '(a) Start from v ∈ N(A − λI). Write what that means as an equation, then rearrange it.', hint: 'Being in the null space of M means Mv = 0. Expand (A − λI)v.', check: 'You end with Av = λv. Also say why v must be non-zero for (v, λ) to count as an eigen-pair.' },
        { ask: '(b) Rank of A is n − 1. Use rank-nullity to find the dimension of N(A).', hint: 'rank + nullity = n.', check: 'Nullity is at least 1, so there is a non-zero v with Av = 0. Write Av = 0 as Av = 0·v and connect to (a).' },
        { ask: '(c) The given 3×3 matrix is upper triangular. Write det(A − λI).', hint: 'Subtract λ from each diagonal entry. A triangular matrix stays triangular.', check: 'Similar example: [[2, 5], [0, 3]] gives (2 − λ)(3 − λ), so eigenvalues 2 and 3. Your polynomial should give λ = 0 three times.' },
        { ask: '(c) Last line: what does this example show about "rank n − 1 means exactly one zero eigenvalue"?', hint: 'Compare: rank n − 1 guarantees at least one zero eigenvalue. Does it limit how many?', check: 'Your sentence says "at least one", and uses this matrix as the example with more.' }
      ]}
    ],
    submit: 'Write the final version in your own words and notation. If you get stuck on a step, send me your line and I will check it.'
  };

  const ML2 = {
    key: 'ML-A2', title: 'Intro to ML · Assignment 2 (10%)', due: 'Due Mon 30 Nov, 23:59 IST. Submit <student_id>_A2.zip with the .ipynb and a PDF report.',
    intro: 'Wine dataset: scaling, PCA (lesson 16) and K-means (lesson 13), in Google Colab. Each step below is one notebook cell or one markdown answer.',
    qs: [
      { q: 'Part 1 · Load, scale, PCA (4 marks)', marks: 4, steps: [
        { ask: 'Cell 1: all imports (numpy, pandas, matplotlib, sklearn). Cell 2: load the data exactly as the assignment shows.', hint: 'Check X.shape after loading. Wine has 178 rows and 13 features.', check: 'X.shape prints (178, 13) and y has 3 distinct values.' },
        { ask: 'Scale X with StandardScaler. Markdown: why scale before PCA and K-means?', hint: 'Look at X.describe(): compare the range of proline with hue. PCA chases variance and K-means uses distance.', check: 'After scaling, every column has mean about 0 and std about 1. Your markdown names a feature that would dominate without scaling.' },
        { ask: 'Fit PCA with 2 components on the scaled data. Scatter PC1 vs PC2, coloured by true class, with a legend.', hint: 'Loop over the 3 classes and call plt.scatter once per class with label=…; that gives a clean legend.', check: 'Three visible groups, axis labels PC1 and PC2, a legend with 3 entries.' },
        { ask: 'Report explained_variance_ratio_ for each component and their sum, as percentages.', hint: 'It is an attribute of the fitted PCA object.', check: 'Two numbers, each between 0 and 1, the first larger than the second, sum well under 100%.' },
        { ask: 'Q3: from pca.components_, list the top 3 features for each component.', hint: 'components_ has shape (2, 13). Sort each row by absolute value and map indices to data.feature_names.', check: 'You rank by |loading|, not by signed value, and you say the sign gives direction only.' }
      ]},
      { q: 'Part 2 · K-means (6 marks)', marks: 6, steps: [
        { ask: 'Elbow: for k = 1 to 10, fit KMeans on the scaled data and append the SSE. Plot it.', hint: 'The fitted model stores SSE as inertia_. Keep random_state fixed and set n_init so runs are repeatable.', check: 'The curve falls steeply, then flattens. 10 points on the plot.' },
        { ask: 'Markdown: which k does the elbow suggest, and why?', hint: 'Where does adding one more cluster stop paying off? Compare with how many wine classes there are.', check: 'You name one k and point to the bend in your plot.' },
        { ask: 'Cluster with that k and compare to the labels with pd.crosstab(clusters, y).', hint: 'Cluster ids are arbitrary: cluster 0 does not have to mean class 0.', check: 'Each cluster row has one dominant class. You count how many points fall outside their dominant class.' },
        { ask: 'Plot the clusters on the PCA axes from Part 1. Markdown: where and why do they disagree with the true classes?', hint: 'Put the two scatters side by side. Look at points between groups.', check: 'You mention boundary points, and that K-means assumes round, similar-sized clusters.' }
      ]},
      { q: 'Before you zip', marks: 0, steps: [
        { ask: 'Runtime → Restart and run all. Fix anything that breaks.', hint: 'Hidden state from earlier runs is the usual cause of failures.', check: 'Every cell runs top to bottom with no error.' },
        { ask: 'Export the PDF report: explanations, figures, short code snippets. Zip it with the .ipynb as <student_id>_A2.zip.', hint: 'Colab: File → Print → Save as PDF works, or download as .ipynb and convert.', check: 'Zip name matches the pattern; both files are inside.' }
      ]}
    ],
    submit: 'Send me your notebook output and I will review it against each marking point before you zip.'
  };

  const PY4 = {
    key: 'PY-QZ4', title: 'Python · QzHW count 4 (AQI analysis)', due: 'Due Sun 29 Nov, 23:59 IST. One PDF, max 5 pages, no code needed.',
    intro: 'Collect at least 100 AQI readings for your area, save as CSV, plot as a time series, and draw 5 observations with different chart types (lesson 15).',
    qs: [
      { q: 'Data', marks: 0, steps: [
        { ask: 'Pick a source and download at least 100 readings. Note the station, date range and interval (15-min, hourly or daily).', hint: 'CPCB CCR dashboard (station-level hourly data, Excel/CSV download) is the most reliable for Pune. Hourly over 5–7 days gives 120–170 points.', check: 'Your CSV has a timestamp column and an AQI or pollutant column, and at least 100 rows.' },
        { ask: 'Load the CSV with pandas, parse the timestamp, and set it as the index.', hint: 'pd.read_csv(…, parse_dates=[…]) then df.set_index(…).', check: 'df.index is a DatetimeIndex and df.shape[0] ≥ 100.' }
      ]},
      { q: 'Five charts, five observations', marks: 0, steps: [
        { ask: '1 · Time series with a 24-hour rolling mean.', hint: 'df["AQI"].rolling(24).mean() for hourly data.', check: 'Your observation names a trend direction and a time span.' },
        { ask: '2 · Box plot by hour of day.', hint: 'Group on df.index.hour.', check: 'Your observation names peak hours and gives a likely cause.' },
        { ask: '3 · Heatmap of day × hour.', hint: 'pivot_table(index=date, columns=hour, values=AQI) then imshow.', check: 'Your observation names the worst day or time block.' },
        { ask: '4 · Histogram, or counts per AQI band (Good, Satisfactory, Moderate, Poor, Very Poor).', hint: 'pd.cut with the CPCB band edges 0, 50, 100, 200, 300, 400, 500.', check: 'Your observation gives a share, for example what percent of hours were Moderate or worse.' },
        { ask: '5 · A comparison: PM2.5 vs PM10, or weekday vs weekend.', hint: 'Use whichever extra columns your source gives you.', check: 'Your observation compares two things with numbers.' }
      ]},
      { q: 'Write-up', marks: 0, steps: [
        { ask: 'For each chart: one sentence of finding, one sentence of likely cause. Keep to 5 pages and export to PDF.', hint: 'Put the location, dates and interval at the top of page 1.', check: 'Five findings, each tied to one chart, and the PDF is 5 pages or fewer.' }
      ]}
    ],
    submit: 'Get the CSV and I can help set up the plotting code and check your write-up. The observations need to be yours.'
  };

  const LA10 = {
    key: 'LA-A10', title: 'Linear Algebra · Assignment 10', due: 'Due Sat 5 Dec, 11:00 IST. Submit 1 hour before the live session.',
    intro: 'Topics: eigen-decomposition (lesson 20) and positive definite matrices (lesson 21), plus SVD (lesson 11) and projection (lesson 13). 5 questions × 2 marks.',
    qs: [
      { q: 'Q1 · Polar decomposition A = QS from the SVD', marks: 2, steps: [
        { ask: 'Write the SVD of square A, and insert I = VᵀV in the middle: A = U·(VᵀV)·ΣVᵀ. Group it into two factors.', hint: 'Group (UVᵀ) and (VΣVᵀ).', check: 'You have two factors whose product is still UΣVᵀ.' },
        { ask: 'Show your first factor is orthogonal: compute Q Qᵀ.', hint: 'Use UᵀU = I and VᵀV = I.', check: 'You get I in one line.' },
        { ask: 'Show your second factor S is symmetric and PSD.', hint: 'Sᵀ = (VΣVᵀ)ᵀ. For PSD, look at xᵀSx with y = Vᵀx, and recall σᵢ ≥ 0 (lesson 21).', check: 'xᵀSx becomes Σσᵢyᵢ², a sum of non-negative terms.' }
      ]},
      { q: 'Q2 · For which c is [[c,1,1],[1,c,1],[1,1,c]] PD?', marks: 2, steps: [
        { ask: 'Write S as (c − 1)I + J, where J is the all-ones 3×3 matrix. What are the eigenvalues of J?', hint: 'J has rank 1. J·(1,1,1) = ? And any vector whose entries sum to 0 gives J·v = ?', check: 'J has one eigenvalue equal to 3 and two equal to 0.' },
        { ask: 'Shift: eigenvalues of (c − 1)I + J are the eigenvalues of J plus (c − 1).', hint: 'Adding αI adds α to every eigenvalue, same eigenvectors.', check: 'Test c = 2: S = [[2,1,1],[1,2,1],[1,1,2]] has eigenvalues 4, 1, 1.' },
        { ask: 'Require every eigenvalue > 0 and solve for c.', hint: 'Two inequalities; keep the stricter one.', check: 'c = 2 should be inside your range and c = 0 outside it.' }
      ]},
      { q: 'Q3 · A ≻ 0 and B ≻ 0 ⇒ A + B ≻ 0', marks: 2, steps: [
        { ask: 'Pick the PD test that adds up nicely: eigenvalues, or the quadratic form xᵀMx?', hint: 'Eigenvalues of A + B are not simply sums. The quadratic form is linear in the matrix.', check: 'You chose xᵀ(A + B)x.' },
        { ask: 'Expand xᵀ(A + B)x for x ≠ 0 and use the PD definition for each term.', hint: 'Also note A + B must be symmetric for the definition to apply.', check: 'Your final line is a sum of two strictly positive numbers.' }
      ]},
      { q: 'Q4 · Diagonal entries ≥ λmin', marks: 2, steps: [
        { ask: 'Write Aᵢᵢ as a quadratic form using a standard basis vector.', hint: 'Lesson 21: Aₖₖ = eₖᵀAeₖ.', check: 'Your expression has eᵢ on both sides.' },
        { ask: 'Apply the Rayleigh quotient bound with x = eᵢ (lesson 20). What is eᵢᵀeᵢ?', hint: 'λmin ≤ xᵀAx / xᵀx for symmetric A.', check: 'You conclude Aᵢᵢ ≥ λmin for every i. Check on diag(2, 5): diagonal 2, 5 and λmin = 2.' }
      ]},
      { q: 'Q5 · A PD projection must be I', marks: 2, steps: [
        { ask: 'Write the projection property and the PD consequence you need.', hint: 'Projection: P² = P. PD ⇒ invertible (lesson 21).', check: 'You have both facts written down.' },
        { ask: 'Multiply P² = P by P⁻¹ on one side.', hint: 'P⁻¹P = I.', check: 'One line gives P = I. Alternative route: eigenvalues of a projection are 0 or 1, PD forbids 0.' }
      ]}
    ],
    submit: 'Write each proof in your own words. Paste a step here and I will check the logic, not write it for you.'
  };
  const PY5 = {
    key: 'PY-A5', title: 'Python · QzHw count 5 (t-SNE)', due: 'Due Sat 5 Dec, 23:59 IST. Submit one PDF of your answers.',
    intro: 'Run the t-SNE practical notebook first, then answer 5 questions in 2–4 sentences each, 1 mark each. Lesson 16 (t-SNE) and lesson 23 of ML (standardising) help.',
    qs: [
      { q: 'Q1 · Why can’t a 2-D scatter show all four fruit features?', marks: 1, steps: [
        { ask: 'Count the features and the axes a scatter plot has. What gets lost?', hint: 'Colour or size can carry a 3rd feature, but 4 plotted together get hard to read.', check: 'Your answer names the number of dimensions and what a 2-D plot can show.' }
      ]},
      { q: 'Q2 · Why standardise before t-SNE?', marks: 1, steps: [
        { ask: 'Compare the units of weight (grams) and sweetness (a small scale). What does t-SNE compute between points?', hint: 't-SNE uses distances. Large-unit features dominate a distance.', check: 'Your answer mentions z = (x − μ)/σ and what goes wrong without it.' }
      ]},
      { q: 'Q3 · Why drop the fruit names, then use them to colour?', marks: 1, steps: [
        { ask: 'Is t-SNE supervised or unsupervised? What would the label do if it were an input?', hint: 'Using labels as input would leak the answer into the map.', check: 'Your answer explains both halves: removing (fair, unsupervised) and colouring (to check if the clusters match).' }
      ]},
      { q: 'Q4 · Two fruits close together in the plot', marks: 1, steps: [
        { ask: 'What does t-SNE preserve well: local neighbours, or global distances?', hint: 'Lesson 16: t-SNE keeps neighbourhoods; distances between far clusters are not reliable.', check: 'Your answer says they were similar in the original features, with the caveat about global distances.' }
      ]},
      { q: 'Q5 · Customer records', marks: 1, steps: [
        { ask: 'Which steps would you apply (encode, standardise, t-SNE), and what would the company look for in the map?', hint: 'Product preference is categorical: it needs encoding.', check: 'Your answer names a concrete use, such as spotting customer segments to target.' }
      ]}
    ],
    submit: 'Write the five answers yourself from what you saw in the notebook. Paste a draft here and I will tell you which ones are thin.'
  };
  const PY6 = {
    key: 'PY-A6', title: 'Python · QzHw count 6 (AQI project)', due: 'Due Sat 12 Dec, 23:59 IST. Submit a zip with run instructions.',
    intro: 'Open-ended: an interactive front end over your Python AQI analysis from the earlier homework. AI tools are explicitly allowed by the instructor for this one. Backend must be Python.',
    qs: [
      { q: 'Plan', marks: 0, steps: [
        { ask: 'Pick a stack. Easiest all-Python route: Streamlit or Plotly Dash. Write which one.', hint: 'Streamlit: one .py file, run with "streamlit run app.py".', check: 'Backend analysis stays in Python.' },
        { ask: 'List 4–6 features. Suggested by the instructor: raw time series, exponential moving average, summary statistics, comparison across locations, multiple chart types.', hint: 'EMA in pandas: series.ewm(span=24).mean().', check: 'Each feature maps to one widget (dropdown, slider, checkbox) and one chart.' }
      ]},
      { q: 'Build', marks: 0, steps: [
        { ask: 'Load your AQI CSV with pandas and add a location dropdown and date-range slider.', hint: 'Put data loading in a cached function so the app stays fast.', check: 'Changing the dropdown redraws the charts.' },
        { ask: 'Add the EMA overlay with a slider for the span, and a stats panel (mean, max, % of hours in each AQI band).', hint: 'Reuse the band edges from your earlier homework.', check: 'Moving the span slider visibly smooths the curve.' },
        { ask: 'Add a location comparison (data from classmates) and at least two chart types from class.', hint: 'Box plot per location, or overlaid lines.', check: 'Two locations appear on one chart with a legend.' }
      ]},
      { q: 'Package', marks: 0, steps: [
        { ask: 'Write README.md: requirements, install, one command to run, and a screenshot.', hint: 'pip freeze > requirements.txt, then trim it.', check: 'A classmate can run it from the README alone.' }
      ]}
    ],
    submit: 'This project allows AI help, so I can help you build the app itself. Ask when you are ready.'
  };

  const LA11 = {
    key: 'LA-A11', title: 'Linear Algebra · Assignment 11 (practice)', due: 'Practice only: no submission. Covers lesson 22 (vector and matrix calculus).',
    intro: 'Six derivation drills. Since this one is not graded, each self-check shows the final result so you can verify your own working.',
    qs: [
      { q: 'Q1 · Jacobian of f = (x₁x₂ + e^{x₃}, x₁² − x₂x₃, sin(x₁ + x₂))', marks: 0, steps: [
        { ask: 'Write J as 3 × 3: row i = gradient of fᵢ, columns = x₁, x₂, x₃.', hint: 'Differentiate each output by each input.', check: 'Row 1: [x₂, x₁, e^{x₃}]. Row 2: [2x₁, −x₃, −x₂]. Row 3: [cos(x₁+x₂), cos(x₁+x₂), 0].' } ]},
      { q: 'Q2 · f(x, y) = xᵀAy + ½xᵀQx, Q symmetric', marks: 0, steps: [
        { ask: 'Use d(bᵀx) = bᵀdx for the first term (in x, then in y) and the quadratic rule for the second.', hint: 'xᵀAy = (Ay)ᵀx = (Aᵀx)ᵀy.', check: '∇ₓf = Ay + Qx;  ∇ᵧf = Aᵀx.' } ]},
      { q: 'Q3 · ∇ of h = log(1 + e^{x₁x₂} + sin x₃)', marks: 0, steps: [
        { ask: 'Outer: log(u) → 1/u. Inner: differentiate u = 1 + e^{x₁x₂} + sin x₃ by each xᵢ.', hint: 'd(e^{x₁x₂})/dx₁ = x₂e^{x₁x₂}.', check: '∇h = (x₂e^{x₁x₂}, x₁e^{x₁x₂}, cos x₃) / (1 + e^{x₁x₂} + sin x₃).' } ]},
      { q: 'Q4 · h(w, x) = (Bw) ⊙ (Cx)', marks: 0, steps: [
        { ask: 'Use d(u ⊙ v) = du ⊙ v + u ⊙ dv, and write "a ⊙ (M dw)" as diag(a)·M dw.', hint: 'Elementwise product with a vector = multiply by its diagonal matrix.', check: '∂h/∂w = diag(Cx)·B;  ∂h/∂x = diag(Bw)·C.' } ]},
      { q: 'Q5 · F(t) = tr((A + tB)⁻¹C)', marks: 0, steps: [
        { ask: 'Let X = A + tB, so dX = B dt. Use d(X⁻¹) = −X⁻¹(dX)X⁻¹ and linearity of trace.', hint: 'tr is linear, so d tr(Y) = tr(dY).', check: 'dF/dt = −tr((A + tB)⁻¹ B (A + tB)⁻¹ C).' } ]},
      { q: 'Q6 · ∇_X of ½‖AXB − C‖²_F', marks: 0, steps: [
        { ask: 'Let R = AXB − C. Then df = ⟨R, A dX B⟩ = tr(Rᵀ A dX B). Move factors with the cyclic trace to read off G.', hint: 'tr(RᵀA dX B) = tr(B RᵀA dX) = ⟨AᵀRBᵀ, dX⟩.', check: '∇_X f = Aᵀ(AXB − C)Bᵀ.' } ]}
    ],
    submit: 'Not submitted. If a step does not match, paste your working and I will find the slip.'
  };
  const ML3 = {
    key: 'ML-A3', title: 'Intro to ML · Assignment 3 (MNIST FFN)', due: 'Due Sun 20 Dec, 23:59 IST. One Colab notebook named [student id]_A3.ipynb, zipped as [student id].zip. Weight 10%.',
    intro: 'Feed-forward network on MNIST in PyTorch (or TensorFlow). Lessons 18–21 (networks, activations, training, backprop) and 24 (the PyTorch training loop).',
    qs: [
      { q: 'Data exploration (2 marks)', marks: 2, steps: [
        { ask: 'First cell: the given imports. Load train and val MNIST with transforms.ToTensor() (Normalize optional).', hint: 'Use exactly the datasets.MNIST calls in the brief.', check: 'len(train_dataset) is 60,000 and len(val_dataset) is 10,000.' },
        { ask: 'Plot 3 random training images with plt.imshow, titled with their labels.', hint: 'An image tensor is 1×28×28: squeeze the first dimension.', check: 'Three digits shown, each title matches what you see.' },
        { ask: 'Make DataLoaders: batch 64, shuffle=True for train; batch 128, shuffle=False for val.', hint: 'torch.utils.data.DataLoader.', check: 'One train batch has images of shape [64, 1, 28, 28].' }
      ]},
      { q: 'Build the FFN (2 marks)', marks: 2, steps: [
        { ask: 'Complete class FFN(nn.Module): build Linear layers from input_size through each hidden size to 10 outputs, with the chosen activation between them.', hint: 'Map "relu"/"tanh"/"sigmoid" to nn.ReLU/nn.Tanh/nn.Sigmoid; no activation after the last layer (CrossEntropyLoss expects raw scores).', check: 'model(torch.zeros(2, input_size)) returns shape [2, 10].' },
        { ask: 'Work out input_size and instantiate the model the brief specifies, then count trainable parameters.', hint: 'Flattened h × b image → h·b inputs. Count with sum(p.numel() for p in model.parameters() if p.requires_grad).', check: 'Verify by hand: each Linear layer has (in × out) + out parameters (lesson 18).' }
      ]},
      { q: 'Training loop (2 marks)', marks: 2, steps: [
        { ask: 'Fill the optimiser branches: Adam and SGD on model.parameters() with lr.', hint: 'torch.optim.Adam / torch.optim.SGD.', check: 'An unknown name still raises ValueError.' },
        { ask: 'Inside the batch loop: forward → loss → zero_grad → backward → step, and count correct predictions.', hint: 'Lesson 24 has the order. Predicted class = argmax over dim 1.', check: 'Training loss falls over the first 2–3 epochs.' },
        { ask: 'Validation under model.eval() and torch.no_grad(); append epoch losses and accuracies.', hint: 'Average the loss over batches; accuracy = correct / total.', check: 'Returned lists have one entry per epoch.' }
      ]},
      { q: 'Experiments: pick any 2 of 3 (4 marks)', marks: 4, steps: [
        { ask: 'Exp 1: same 400–128 network with Adam (lr 0.001) vs SGD (lr 0.01); plot validation accuracy vs epochs.', hint: 'Answer: which reaches good accuracy in fewer epochs, and why (adaptive lr, momentum — lesson 24).', check: 'Two curves, one plot, legend, labelled axes.' },
        { ask: 'Exp 2: ReLU vs Tanh vs Sigmoid with Adam 0.001; compare final validation accuracy and loss.', hint: 'Lesson 19: saturation and vanishing gradients.', check: 'A small table of the three final numbers plus your reasoning.' },
        { ask: 'Exp 3: compare the two architectures in the brief; plot validation accuracy; discuss cost.', hint: 'Use your parameter counts and time per epoch as the cost measure.', check: 'Answer states whether deeper helped and by how much it cost.' }
      ]}
    ],
    submit: 'Write the notebook yourself. Paste an error or a cell that does not behave and I will help you debug it.'
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  function render(c) {
    const qs = c.qs.map((q, qi) => `<div class="cq"><h4>${esc(q.q)}${q.marks ? ` <span class="cmarks">${q.marks} marks</span>` : ''}</h4>${q.steps.map((s, si) => {
      const id = `${c.key}-${qi}-${si}`;
      return `<div class="cstep"><p class="cask"><b>Step ${si + 1}.</b> ${esc(s.ask)}</p>
        <textarea class="cline" data-k="coach.${id}" rows="2" placeholder="Your line of working">${esc(get('coach.' + id))}</textarea>
        <div class="cbtns"><details><summary>Hint</summary><p>${esc(s.hint)}</p></details><details><summary>Self-check</summary><p>${esc(s.check)}</p></details></div></div>`;
    }).join('')}</div>`).join('');
    return `<details class="coach"><summary>Assignment coach: ${esc(c.title)}</summary><p class="coach-due">${esc(c.due)}</p><p>${esc(c.intro)}</p>${qs}<p class="w-note">${esc(c.submit)}</p></details>`;
  }
  function bind(root) {
    root.querySelectorAll('textarea.cline').forEach(t => { t.oninput = () => set(t.dataset.k, t.value); });
  }
  window.COACH = {
    map: { 'LA-11': [LA10], 'LA-12': [LA9], 'LA-13': [LA9, LA10], 'LA-18': [LA9], 'LA-19': [LA9], 'LA-20': [LA10], 'LA-21': [LA10], 'LA-22': [LA11], 'ML-13': [ML2], 'ML-16': [ML2], 'ML-18': [ML3], 'ML-20': [ML3], 'ML-24': [ML3], 'PY-15': [PY4, PY6], 'PY-16': [PY5] },
    render, bind, all: [ML3, LA11, PY6, LA10, PY5, LA9, ML2, PY4]
  };
})();

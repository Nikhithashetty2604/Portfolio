const profile = { email: "nikhitha2604@gmail.com", phone: "+1 458-261-8795", linkedin: "https://www.linkedin.com/in/nikhitha-kemisetty-737760227/", github: "", location: "Corvallis, Oregon, USA" };
const projects = [
  {
    "name": "Air Pollution Prediction",
    "type": "AI/ML",
    "art": "",
    "desc": "Machine learning for environmental monitoring and air quality prediction.",
    "tech": "Python \u00b7 Django \u00b7 Machine learning \u00b7 Data analysis",
    "detail": "An academic air quality prediction project focused on areas near New Delhi. The documented design uses environmental and traffic indicators to estimate AQI and presents predictions through a web application.",
    "problem": "Understanding changes in air quality can support informed environmental decisions.",
    "approach": "The project documents data collection, exploratory checks for missing values and outliers, mean imputation, linear regression and evaluation using error metrics. The Django design includes user registration, prediction and administrator reporting.",
    "results": "The supplied conclusion reports 96% precision for predicted AQI, but does not define the metric or provide reproducible evaluation data. This is a reported result, not independently verified. Reconstruction: 29,531 daily records. Next-day AQI model: MAE 20.74, RMSE 42.54, R\u00b2 0.737; persistence baseline MAE 19.25. Train 19,987; test 4,334. Chart: mean observed AQI by city, not predictions.",
    "learning": "Data preprocessing, predictive modeling, model evaluation and web application integration.",
    "future": "Validate on held-out dates and locations, report MAE and RMSE, and integrate reliable live measurements.",
    "role": "My resume identifies this as an academic project involving air quality prediction and integration of machine learning with Python and Django. My exact individual responsibilities for data preparation, training and interface development are not separately documented; I do not claim sole ownership."
  },
  {
    "name": "Financial Distress Prediction",
    "type": "Data",
    "art": "",
    "desc": "Predictive classification of corporate financial risk using financial and network features.",
    "tech": "Python \u00b7 Classification \u00b7 Machine learning \u00b7 Data analysis",
    "detail": "A three-person academic project exploring whether relationships between companies can improve financial distress classification. The proposed design combines financial indicators with similarity and correlation networks.",
    "problem": "Financial analysis may not always identify early signs of instability. Predictive models can help identify potential risks.",
    "approach": "The report proposes similarity and correlation networks and five classifiers. Its sample implementation trains classifiers on vectorized firm identifiers; the network-feature implementation is not demonstrated in the supplied code excerpt.",
    "results": "The report\u2019s algorithm chart shows Random Forest at approximately 55% accuracy. The sample code uses firm identifiers as inputs and does not establish the proposed network-feature improvement. The 97.2% resume claim requires verification. Reconstruction: 100 firm-year records, 20 firms. Firm-grouped five-fold cross-validation: accuracy 46.0%, F1 0.438; confusion matrix [[25, 25], [29, 21]] (healthy, bankrupt). Retrospective classification, not prospective bankruptcy forecasting. Research dataset provenance is author-reported.",
    "learning": "Feature engineering, comparative model evaluation and financial risk prediction.",
    "future": "Explainable AI, class imbalance analysis, automated data pipelines and API-based predictions.",
    "role": "I was one of three named contributors to the 2024\u20132025 major project. My resume describes work on classification and network-based features. The report does not assign individual modules, so specific implementation ownership remains to be confirmed."
  },
  {
    "name": "Civic Analytics Dashboard",
    "type": "Software",
    "art": "",
    "desc": "Frontend development and visualization of municipal waste data during a Swecha internship.",
    "tech": "React \u00b7 JavaScript \u00b7 HTML \u00b7 CSS \u00b7 Full stack",
    "detail": "During my Swecha internship (June\u2013December 2022), I contributed to a civic dashboard that presented garbage percentages across 18 geographic areas. The goal was to make municipal waste information easier to understand and compare.",
    "problem": "Area-wise waste figures are difficult to interpret when presented as raw records. A dashboard provides a common visual interface for comparing locations and identifying areas that may warrant further investigation.",
    "approach": "The project brought together area-wise waste data, backend functionality and a React presentation layer. The frontend displayed garbage percentages by geographic area. The exact API routes, database schema and percentage calculation are not available for verification.",
    "results": "The dashboard covered 18 geographic areas. This is a measure of project scope, not a measured reduction in waste or improvement in municipal operations. Reconstruction: 2,911 geocoded bin records. Counts represent records, not collection percentages. React component is a separate reconstruction; this static demo uses JavaScript.",
    "learning": "Translating data into understandable interfaces, developing frontend components, working across application layers and collaborating through version control.",
    "future": "Add documented metric definitions, accessible charts, geographic filters, data validation and automated updates. These are proposed improvements, not existing features.",
    "role": "My primary contribution was frontend development using React.js, JavaScript, HTML and CSS. I also contributed to backend functionality and database management using Node.js, Express.js, MongoDB and MySQL, and collaborated with team members using Git and GitHub."
  }
];

import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import StratifiedGroupKFold, cross_val_predict
from sklearn.metrics import accuracy_score, f1_score, confusion_matrix

df = pd.read_csv('financial-data.csv')
features = ['Debt_to_Equity','Current_Ratio','ROA','Net_Profit_Margin']
y = df.Status.eq('Bankrupt').astype(int)
cv = StratifiedGroupKFold(n_splits=5, shuffle=True, random_state=42)
model = RandomForestClassifier(n_estimators=100, random_state=42)
pred = cross_val_predict(model,df[features],y,groups=df.Firm,cv=cv)
print('Accuracy',accuracy_score(y,pred))
print('F1',f1_score(y,pred))
print(confusion_matrix(y,pred))

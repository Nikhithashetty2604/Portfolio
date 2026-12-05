import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

df = pd.read_csv('air-data.csv', parse_dates=['Date']).sort_values(['City','Date'])
g = df.groupby('City')
df['target'] = g.AQI.shift(-1)
df['target_date'] = g.Date.shift(-1)
df = df[(df.target_date-df.Date).dt.days.eq(1)].dropna(subset=['AQI','target'])
features = ['AQI']
train = df[df.target_date < '2020-01-01']
test = df[df.Date >= '2020-01-01']
model = RandomForestRegressor(n_estimators=80, max_depth=10, random_state=42, n_jobs=2)
model.fit(train[features], train.target)
pred = model.predict(test[features])
print('MAE', mean_absolute_error(test.target,pred))
print('RMSE', mean_squared_error(test.target,pred)**0.5)
print('R2', r2_score(test.target,pred))
print('Persistence MAE', mean_absolute_error(test.target,test.AQI))

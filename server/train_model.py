import pandas as pd
from sklearn.multioutput import MultiOutputRegressor
from sklearn.ensemble import RandomForestRegressor
import pickle

data = pd.read_csv('./students_data.csv')

X = data[[
    "study_hours",
    "attendance",
    "sleep_hours",
    "previous_marks",
    "assignment_score"
]]

Y = data[[
    "math_marks",
    "science_marks",
    "english_marks"
]]

model = MultiOutputRegressor(RandomForestRegressor(n_estimators=100,random_state=42))
model.fit(X,Y)

pickle.dump(model,open("student_model.pkl","wb"))
print("model trained")
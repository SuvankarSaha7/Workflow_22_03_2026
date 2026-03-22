import pandas as pd
import uvicorn 
from fastapi import FastAPI,HTTPException , Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from Database.db import SessionLocal, engine ,Base
import Database_Models.models as models
import Database_Schema.schema as schema


# Load .env only for local development

app = FastAPI()

# DEPENDENCY----
def get_db():
    db=SessionLocal() # open a new session for this request
    try:
        yield db  # give the session to the route function
    finally:
        db.close() # always close the session after request is done
# the above function is basically used in FASTAPI to ensure that every request gets it's own session and it's properly closed

# cors to connect client and api
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ✅ your React app's address
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
Base.metadata.create_all(bind=engine)

# ─── HELPER: clean Excel cell values ─────────────────────────────────────────
def clean_value(value):
    if pd.isna(value):
        return None          # turn NaN into None (DB-friendly null)
    return str(value).strip() # remove extra whitespace



# with app.app_context():
#     db.create_all()


# Getting all the divisions from db for real this time

@app.get("/divisions",response_model=list[schema.DIVISION_RESPONSE])
async def get_divisions(db:Session = Depends(get_db)):
    divisions = db.query(models.DIVISION_MASTER_MODEL).all()

    if not divisions:
        raise HTTPException(status_code=404,detail="No division Found") 
    
    return divisions


# Getting all users data to show them in Dashboard

@app.get("/users",response_model=list[schema.USER_MASTER_RESPONSE])
async def get_Users(db:Session = Depends(get_db)):
    users = db.query(models.USER_MASTER_MODEL).all()

    if not users:
        HTTPException(status_code=404, detail="No users found")
    
    return users

    
@app.route("/")
def home():
    return "✅ Flask is working excellent!"


if __name__ == '__main__':
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)

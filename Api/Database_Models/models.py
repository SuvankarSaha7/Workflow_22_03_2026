from sqlalchemy import Column,Integer,String,DateTime,ForeignKey , BigInteger
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from Database.db import Base


class COMPANY_MASTER_MODEL(Base):
    __tablename__ = "COMPANY_MASTER"

    COMP_ID= Column(Integer,primary_key=True,index=True,autoincrement=True)
    COMP_NAME= Column( String(50),nullable=False)
    COMP_CODE = Column( String(50),nullable=False)
    STATUS = Column(Integer,default=1)
    CREATED_AT= Column(DateTime, server_default=func.now())
    CREATED_BY=Column(String(100))
    MODIFIED_AT=Column(DateTime)
    MODIFIED_BY=Column(String(100))

    DIVISONS = relationship("DIVISION_MASTER_MODEL",back_populates="COMPANY")
    LEVELS = relationship("LEVEL_MASTER_MODEL",back_populates="COMPANY")
    GRADES = relationship("GRADE_MASTER_MODEL",back_populates="COMPANY")
    LEVEL_GRADES= relationship("LEVEL_GRADE_MAPPING_MASTER_MODEL",back_populates="COMPANY")





####################################################################################

class DIVISION_MASTER_MODEL(Base):
    __tablename__ = "DIVISION_MASTER"

    DIV_ID= Column(Integer,primary_key=True,index=True,autoincrement=True)
    DIV_NAME= Column( String(50),nullable=False)
    DIV_CODE = Column( String(50),nullable=False)
    STATUS = Column(Integer,default=1)
    CREATED_AT= Column(DateTime,server_default=func.now())
    CREATED_BY=Column(String(100))
    MODIFIED_AT=Column(DateTime,onupdate=func.now())
    MODIFIED_BY=Column(String(100))

    COMP_ID = Column(Integer,ForeignKey("COMPANY_MASTER.COMP_ID"))
    COMPANY = relationship("COMPANY_MASTER_MODEL",back_populates="DIVISONS")



##########################################################################

class LEVEL_MASTER_MODEL(Base):
    __tablename__ = "LEVEL_MASTER"

    LVL_ID= Column(Integer,primary_key=True,index=True,autoincrement=True)
    LVL_NAME= Column( String(50),nullable=False)
    LVL_CODE = Column( String(50),nullable=False)
    STATUS = Column(Integer,default=1)
    CREATED_AT= Column(DateTime,server_default=func.now())
    CREATED_BY=Column(String(100))
    MODIFIED_AT=Column(DateTime,onupdate=func.now())
    MODIFIED_BY=Column(String(100))

    COMP_ID = Column(Integer,ForeignKey("COMPANY_MASTER.COMP_ID"))

    COMPANY=relationship("COMPANY_MASTER_MODEL",back_populates="LEVELS")
    LEVEL_GRADES = relationship("LEVEL_GRADE_MAPPING_MASTER_MODEL",back_populates="LEVEL")



###########################################################################################



class GRADE_MASTER_MODEL(Base):
    __tablename__ = "GRADE_MASTER"

    GRD_ID= Column(Integer,primary_key=True,index=True,autoincrement=True)
    
    GRD_NAME= Column( String(50),nullable=False)
    GRD_CODE = Column( String(50),nullable=False)
    STATUS = Column(Integer,default=1)
    CREATED_AT= Column(DateTime,server_default=func.now())
    CREATED_BY=Column(String(100))
    MODIFIED_AT=Column(DateTime,onupdate=func.now())
    MODIFIED_BY=Column(String(100))


    COMP_ID = Column(Integer, ForeignKey("COMPANY_MASTER.COMP_ID"))

    COMPANY = relationship("COMPANY_MASTER_MODEL",back_populates="GRADES")
    LEVEL_GRADES = relationship("LEVEL_GRADE_MAPPING_MASTER_MODEL",back_populates="GRADE")


#######################################################################################


class LEVEL_GRADE_MAPPING_MASTER_MODEL(Base):
    __tablename__ = "LEVEL_GRADE_MAPPING_MASTER"

    LVL_GRD_ID= Column(Integer,primary_key=True,index=True,autoincrement=True)
    
    STATUS = Column(Integer,default=1)
    CREATED_AT= Column(DateTime,server_default=func.now())
    CREATED_BY=Column(String(100))
    MODIFIED_AT=Column(DateTime,onupdate=func.now())
    MODIFIED_BY=Column(String(100))


    COMP_ID = Column(Integer,ForeignKey("COMPANY_MASTER.COMP_ID"))
    DIV_ID= Column(Integer, ForeignKey("DIVISION_MASTER.DIV_ID"))
    LVL_ID = Column(Integer, ForeignKey("LEVEL_MASTER.LVL_ID"))
    GRD_ID = Column(Integer, ForeignKey("GRADE_MASTER.GRD_ID"))


    COMPANY = relationship("COMPANY_MASTER_MODEL",back_populates="LEVEL_GRADES")
    LEVEL=relationship("LEVEL_MASTER_MODEL",back_populates="LEVEL_GRADES")
    GRADE = relationship("GRADE_MASTER_MODEL",back_populates="LEVEL_GRADES")
    SAMPLING_ENT = relationship("SAMPLING_ENTITLEMENT_MASTER_MODEL",back_populates="LVL_GRADES")




##########################################################################################




class SAMPLING_ENTITLEMENT_MASTER_MODEL(Base):
    __tablename__ = "SAMPLING_ENTITLEMENT_MASTER"

    SAMP_ENT_ID= Column(Integer(),primary_key=True,index=True,autoincrement=True)
    
    SAMP_AMOUNT=Column( String(50),nullable=False)
    STATUS = Column(Integer,default=1)
    CREATED_AT= Column(DateTime,server_default=func.now())
    CREATED_BY=Column(String(100))
    MODIFIED_AT=Column(DateTime,onupdate=func.now())
    MODIFIED_BY=Column(String(100))


    LVL_GRD_ID= Column(Integer,ForeignKey("LEVEL_GRADE_MAPPING_MASTER.LVL_GRD_ID"))
    
    LVL_GRADES = relationship("LEVEL_GRADE_MAPPING_MASTER_MODEL",back_populates="SAMPLING_ENT")


        
class USER_MASTER_MODEL(Base):
    __tablename__ = "user_master"
    id = Column(Integer(), primary_key=True,index=True,autoincrement=True)
    name = Column(String(200),nullable=False)
    user_id = Column(Integer(),nullable=False)
    email_id = Column(String(200),nullable=False,index=True,unique=True)
    DOB = Column(DateTime, nullable=True)
    Title = Column(String(50),nullable=False)
    Gender = Column(String(10),nullable=True)
    Grade = Column(String(50),nullable=False)
    Level = Column(String(10),nullable=False)
    DOJ = Column(DateTime,nullable=False)
    Mobile_number = Column(BigInteger,nullable=False)
    Division = Column(String(50),nullable=False)
    Division1 = Column(String(50),nullable=False)
    Unit = Column(String(100),nullable=False)
    Function = Column(String(50),nullable=False)
    Category = Column(String(50),nullable=False)
    Cluster = Column(String(50),nullable=False)
    Company_code = Column(String(100),nullable=False)
    STATUS = Column(Integer,default=1)
    CREATED_AT= Column(DateTime,server_default=func.now())
    REQUESTED_BY=Column(String(100))
    MODIFIED_AT=Column(DateTime,onupdate=func.now())
    MODIFIED_BY=Column(String(100))
    

    AUDIT = relationship("AUDIT_LOG_MODEL",back_populates="USERS_MASTER")



class AUDIT_LOG_MODEL(Base):
    __tablename__ = "audit_log"
    id = Column(Integer, primary_key=True,index=True,autoincrement=True)
    name = Column(String(200),nullable=False)
    userID = Column(Integer,nullable=False)
    email_id = Column(String(200),nullable=False)
    DOB = Column(DateTime, nullable=True)
    Title = Column(String(50),nullable=False)
    Gender = Column(String(10),nullable=True)
    Grade = Column(String(50),nullable=False)
    Level = Column(String(10),nullable=False)
    DOJ = Column(DateTime,nullable=False)
    Mobile_number = Column(BigInteger,nullable=False)
    Division = Column(String(50),nullable=False)
    Division1 = Column(String(50),nullable=False)
    Unit = Column(String(100),nullable=False)
    Function = Column(String(50),nullable=False)
    Category = Column(String(50),nullable=False)
    Cluster = Column(String(50),nullable=False)
    Company_code = Column(String(100),nullable=False)
    STATUS = Column(Integer,default=1)
    CREATED_AT= Column(DateTime,server_default=func.now())
    REQUESTED_BY=Column(String(100))
    MODIFIED_AT=Column(DateTime,onupdate=func.now())
    MODIFIED_BY=Column(String(100))
    user_id = Column(Integer, ForeignKey("user_master.id"))

    USERS_MASTER = relationship("USER_MASTER_MODEL",back_populates="AUDIT")

    


# variable_name = relationship("ModelClassName", back_populates="variable_in_other_model")
#    ↑                              ↑                               ↑
# how you access it          CLASS name of               must match variable name
# in your code               related model               defined in the other model
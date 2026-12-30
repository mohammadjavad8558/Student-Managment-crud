from pydantic import BaseModel, ConfigDict, EmailStr, Field


class StudentBase(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    major: str = Field(min_length=2, max_length=120)
    age: int = Field(ge=16, le=100)


class StudentCreate(StudentBase):
    pass


class StudentUpdate(StudentBase):
    pass


class StudentRead(StudentBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

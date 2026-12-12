
CREATE DATABASE Product
GO
-- ============================================================
-- USERS TABLE
-- ============================================================
CREATE TABLE Users (
    Id           INT IDENTITY(1,1) PRIMARY KEY,
    Name         NVARCHAR(200) NOT NULL,
    Email        NVARCHAR(300) NOT NULL UNIQUE,
    PhoneNumber  NVARCHAR(20)  NOT NULL DEFAULT '',
    PasswordHash NVARCHAR(500) NOT NULL,
    Role         NVARCHAR(20)  NOT NULL DEFAULT 'user',
    IsActive     BIT           NOT NULL DEFAULT 1
);
GO

-- Get user by email
CREATE PROCEDURE sp_GetUserByEmail
    @Email NVARCHAR(300)
AS
BEGIN
    SELECT Id, Name, Email, PhoneNumber, PasswordHash, Role, IsActive
    FROM Users
    WHERE Email = @Email AND IsActive = 1;
END
GO

-- Create user
CREATE PROCEDURE sp_CreateUser
    @Name         NVARCHAR(200),
    @Email        NVARCHAR(300),
    @PhoneNumber  NVARCHAR(20),
    @PasswordHash NVARCHAR(500),
    @Role         NVARCHAR(20)
AS
BEGIN
    INSERT INTO Users (Name, Email, PhoneNumber, PasswordHash, Role)
    VALUES (@Name, @Email, @PhoneNumber, @PasswordHash, @Role);

    SELECT CAST(SCOPE_IDENTITY() AS INT) AS Id, @Name AS Name, @Email AS Email,
           @PhoneNumber AS PhoneNumber, @PasswordHash AS PasswordHash,
           @Role AS Role, CAST(1 AS BIT) AS IsActive;
END
GO

-- Update password
CREATE PROCEDURE sp_UpdateUserPassword
    @Id           INT,
    @PasswordHash NVARCHAR(500)
AS
BEGIN
    UPDATE Users SET PasswordHash = @PasswordHash WHERE Id = @Id;
END
GO

-- Get all users (role = user only)
CREATE PROCEDURE sp_GetAllUsers
AS
BEGIN
    SELECT Id, Name, Email, PhoneNumber, PasswordHash, Role, IsActive
    FROM Users
    WHERE Role = 'user' AND IsActive = 1;
END
GO

-- ============================================================
-- PERSONS TABLE
-- ============================================================
CREATE TABLE Persons (
    Id          INT IDENTITY(1,1) PRIMARY KEY,
    Name        NVARCHAR(200) NOT NULL,
    Email       NVARCHAR(300) NOT NULL,
    PhoneNumber NVARCHAR(20)  NOT NULL,
    Address     NVARCHAR(500) NOT NULL
);
GO

-- Get all
CREATE PROCEDURE sp_GetAllPersons
AS
BEGIN
    SELECT Id, Name, Email, PhoneNumber, Address FROM Persons;
END
GO

-- Get by Id
CREATE PROCEDURE sp_GetPersonById
    @Id INT
AS
BEGIN
    SELECT Id, Name, Email, PhoneNumber, Address FROM Persons WHERE Id = @Id;
END
GO

-- Create
CREATE PROCEDURE sp_CreatePerson
    @Name        NVARCHAR(200),
    @Email       NVARCHAR(300),
    @PhoneNumber NVARCHAR(20),
    @Address     NVARCHAR(500)
AS
BEGIN
    INSERT INTO Persons (Name, Email, PhoneNumber, Address)
    VALUES (@Name, @Email, @PhoneNumber, @Address);

    SELECT CAST(SCOPE_IDENTITY() AS INT) AS Id, @Name AS Name,
           @Email AS Email, @PhoneNumber AS PhoneNumber, @Address AS Address;
END
GO


-- Update
CREATE PROCEDURE sp_UpdatePerson
    @Id          INT,
    @Name        NVARCHAR(200),
    @Email       NVARCHAR(300),
    @PhoneNumber NVARCHAR(20),
    @Address     NVARCHAR(500)
AS
BEGIN
    UPDATE Persons
    SET Name = @Name, Email = @Email, PhoneNumber = @PhoneNumber, Address = @Address
    WHERE Id = @Id;
END
GO

-- Delete
CREATE PROCEDURE sp_DeletePerson
    @Id INT
AS
BEGIN
    DELETE FROM Persons WHERE Id = @Id;
END
GO

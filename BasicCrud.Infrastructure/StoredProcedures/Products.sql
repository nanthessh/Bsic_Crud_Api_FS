
--create database Product;

-- Table
CREATE TABLE Products (
    Id          INT IDENTITY(1,1) PRIMARY KEY,
    Name        NVARCHAR(200) NOT NULL,
    Description NVARCHAR(500) NULL,
    Price       DECIMAL(18,2) NOT NULL,
    Stock       INT NOT NULL,
    Category    NVARCHAR(100) NOT NULL,
    IsActive    BIT NOT NULL DEFAULT 1
);
GO

-- Get All
CREATE PROCEDURE sp_GetAllProducts
AS
BEGIN
    SELECT Id, Name, Description, Price, Stock, Category, IsActive
    FROM Products
    WHERE IsActive = 1;
END
GO

-- Get By Id
CREATE PROCEDURE sp_GetProductById
    @Id INT
AS
BEGIN
    SELECT Id, Name, Description, Price, Stock, Category, IsActive
    FROM Products
    WHERE Id = @Id;
END
GO

-- Create
CREATE PROCEDURE sp_CreateProduct
    @Name        NVARCHAR(200),
    @Description NVARCHAR(500),
    @Price       DECIMAL(18,2),
    @Stock       INT,
    @Category    NVARCHAR(100),
    @IsActive    BIT
AS
BEGIN
    INSERT INTO Products (Name, Description, Price, Stock, Category, IsActive)
    VALUES (@Name, @Description, @Price, @Stock, @Category, @IsActive);

    SELECT CAST(SCOPE_IDENTITY() AS INT) AS Id, @Name AS Name, @Description AS Description,
           @Price AS Price, @Stock AS Stock, @Category AS Category, @IsActive AS IsActive;
END
GO

-- Update
CREATE PROCEDURE sp_UpdateProduct
    @Id          INT,
    @Name        NVARCHAR(200),
    @Description NVARCHAR(500),
    @Price       DECIMAL(18,2),
    @Stock       INT,
    @Category    NVARCHAR(100),
    @IsActive    BIT
AS
BEGIN
    UPDATE Products
    SET Name = @Name, Description = @Description, Price = @Price,
        Stock = @Stock, Category = @Category, IsActive = @IsActive
    WHERE Id = @Id;
END
GO

-- Delete
CREATE PROCEDURE sp_DeleteProduct
    @Id INT
AS
BEGIN
    DELETE FROM Products WHERE Id = @Id;
END
GO

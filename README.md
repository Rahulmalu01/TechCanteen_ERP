# TechCanteen ERP

A comprehensive Enterprise Resource Planning (ERP) system designed specifically for restaurant management. Built with Django, this application provides a complete solution for managing restaurant operations including user accounts, membership systems, ordering, and profile management.

## Features

### User Management
- User registration and authentication
- Profile management with personal information
- Secure login/logout functionality

### Restaurant Operations
- **Membership System**: Manage customer memberships and loyalty programs
- **Order Management**: Handle food and beverage orders
- **Wallet System**: Digital wallet for payments and transactions
- **Home Dashboard**: Central hub for restaurant operations

### Technical Features
- Responsive design with Bootstrap 5
- Modern UI with Font Awesome icons
- RESTful API support with Django REST Framework
- Environment-based configuration
- SQLite database (easily configurable for production)

## Technology Stack

- **Backend**: Django 5.2.8
- **Frontend**: HTML5, CSS3, JavaScript
- **UI Framework**: Bootstrap 5.3.2
- **Icons**: Bootstrap Icons, Font Awesome
- **Database**: SQLite (development), PostgreSQL/MySQL (production)
- **API**: Django REST Framework
- **Environment Management**: python-dotenv

## Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Git

### Setup Instructions

1. **Clone the repository**
   `ash
   git clone <repository-url>
   cd resturant
   `

2. **Create virtual environment**
   `ash
   python -m venv venv
   # On Windows
   venv\Scripts\activate
   # On macOS/Linux
   source venv/bin/activate
   `

3. **Install dependencies**
   `ash
   pip install -r requirements.txt
   `

4. **Environment Configuration**
   Create a .env file in the project root:
   `env
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   DATABASE_URL=sqlite:///db.sqlite3
   `

5. **Database Setup**
   `ash
   python manage.py migrate
   `

6. **Create Superuser (Optional)**
   `ash
   python manage.py createsuperuser
   `

7. **Run Development Server**
   `ash
   python manage.py runserver
   `

8. **Access the Application**
   Open your browser and navigate to http://127.0.0.1:8000

## Project Structure

`
resturant/
+-- account/              # User authentication and profiles
¦   +-- migrations/
¦   +-- templates/
¦   +-- models.py
¦   +-- views.py
¦   +-- urls.py
+-- home/                 # Home page and general views
+-- membership/           # Membership management
+-- order/                # Order processing
+-- resturant/            # Django project settings
¦   +-- settings.py
¦   +-- urls.py
¦   +-- wsgi.py
+-- static/               # Static files (CSS, JS, images)
¦   +-- css/
¦   +-- js/
¦   +-- assets/
+-- templates/            # HTML templates
¦   +-- base/
¦   +-- components/
+-- db.sqlite3            # SQLite database
+-- manage.py
+-- requirements.txt
+-- .env                  # Environment variables
+-- README.md
`

## Usage

### For Restaurant Staff
1. Register/Login to access the system
2. Navigate through different modules:
   - **Home**: Overview dashboard
   - **Membership**: Manage customer memberships
   - **Order**: Process customer orders
   - **Wallet**: Handle payments
   - **Profile**: Update personal information

### For Developers
- Use the Django admin panel at /admin/ (requires superuser)
- API endpoints available through Django REST Framework
- Static files are served automatically in development

## API Documentation

The application includes REST API endpoints powered by Django REST Framework. Access the API documentation at /api/ when the server is running.

## Development

### Running Tests
`ash
python manage.py test
`

### Code Formatting
`ash
# Install black for code formatting
pip install black
black .
`

### Database Migrations
`ash
python manage.py makemigrations
python manage.py migrate
`

## Deployment

### Production Checklist
- Set DEBUG = False in settings
- Configure production database (PostgreSQL/MySQL)
- Set up static file serving (nginx/apache)
- Configure environment variables
- Set up SSL certificates
- Run python manage.py collectstatic

### Docker Deployment (Optional)
`dockerfile
# Add Dockerfile and docker-compose.yml for containerized deployment
`

## Contributing

1. Fork the repository
2. Create a feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@techcanteen.com or create an issue in the repository.

## Acknowledgments

- Django Framework
- Bootstrap Team
- Font Awesome
- All contributors

---

**TechCanteen ERP** - Streamlining Restaurant Management

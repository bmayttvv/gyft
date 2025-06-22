from flask import Flask, request
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
import google.generativeai as genai
genai.configure(api_key="AIzaSyBr346pOwAb9qDIqaButgPNenYuDwsD2hg")
    
app = Flask(__name__)
limiter = Limiter(get_remote_address, app=app, default_limits=["50 per day"])
client = genai.GenerativeModel("gemini-2.0-flash")

def courseGen(prompt):
    prompta = f"""
You are a coding course writer. You write courses that teach coding to beginners.
You will be given a prompt that describes the course you need to write.

CRITICAL: You MUST respond with ONLY valid JSON wrapped in ```json blocks. No other text before or after.
For each course, you will create a w3school-style course outline with a title, description, language, and structured parts.
Your task is to generate a course outline in JSON format with the following structure (This is an example of a Python course, the contents are single sentences, but you HAVE to write detailed explinations and examples):
{{
    "t": "Python for Beginners: A Comprehensive Introduction",
    "d": "This course provides a friendly and accessible introduction to Python programming. Learn the fundamentals of Python syntax, data structures, control flow, and object-oriented programming. Build practical projects to solidify your understanding and gain the skills necessary to write your own Python programs.",
    "l": "python",
    "c": [
        {{
            "n": "Part 1: Getting Started with Python",
            "d": "Introduction to Python, installation, setting up a development environment, and basic syntax. Covering variables, data types (integers, floats, strings, booleans), and simple operations. Using the print() function. Examples: simple calculations, string concatenation, and basic input using input().",
            "s": [
                {{
                    "t": "Introduction to Python",
                    "c": "What is Python? Why learn Python? Applications of Python."
                }},
                {{
                    "t": "Setting up your Environment",
                    "c": "Installing Python, choosing an IDE (VS Code, PyCharm), running your first Python program."
                }},
                {{
                    "t": "Variables and Data Types",
                    "c": "Understanding variables, assigning values, exploring integers, floats, strings, and booleans."
                }},
                {{
                    "t": "Basic Operations",
                    "c": "Performing arithmetic operations (+, -, *, /), string concatenation, and working with input."
                }}
            ]
        }},
        {{
            "n": "Part 2: Control Flow and Looping",
            "d": "Exploring conditional statements (if, elif, else) and loop structures (for loops, while loops). Learning about logical operators (and, or, not) and how to use them in control flow. Examples: building a simple calculator, implementing a guessing game, and iterating through lists.",
            "s": [
                {{
                    "t": "Conditional Statements",
                    "c": "Using `if`, `elif`, and `else` to make decisions based on conditions."
                }},
                {{
                    "t": "For Loops",
                    "c": "Iterating through sequences (lists, strings, ranges) using `for` loops."
                }},
                {{
                    "t": "While Loops",
                    "c": "Repeating code blocks as long as a condition is true using `while` loops."
                }},
                {{
                    "t": "Logical Operators",
                    "c": "Combining conditions using `and`, `or`, and `not`."
                }}
            ]
        }},
        {{
            "n": "Part 3: Data Structures: Lists and Dictionaries",
            "d": "In-depth look at lists and dictionaries, two fundamental Python data structures. Covering list operations (accessing elements, slicing, appending, inserting, removing), dictionary operations (adding, accessing, modifying, deleting key-value pairs), and common use cases. Examples: creating a to-do list, managing student records, and counting word frequencies.",
            "s": [
                {{
                    "t": "Lists: Introduction",
                    "c": "Creating lists, accessing elements, list slicing."
                }},
                {{
                    "t": "Lists: Operations",
                    "c": "Appending, inserting, removing, sorting, and searching within lists."
                }},
                {{
                    "t": "Dictionaries: Introduction",
                    "c": "Creating dictionaries, adding key-value pairs, accessing values."
                }},
                {{
                    "t": "Dictionaries: Operations",
                    "c": "Modifying, deleting, iterating through dictionaries."
                }}
            ]
        }},
        {{
            "n": "Part 4: Functions and Modules",
            "d": "Understanding functions for code reusability and modularity. Defining functions, passing arguments, returning values, and using built-in functions. Introduction to modules and importing external libraries. Examples: creating a function to calculate the area of a rectangle, writing a module for mathematical operations, and using the `math` module.",
            "s": [
                {{
                    "t": "Defining Functions",
                    "c": "Creating your own functions with parameters and return values."
                }},
                {{
                    "t": "Function Arguments",
                    "c": "Passing arguments by position and keyword."
                }},
                {{
                    "t": "Built-in Functions",
                    "c": "Exploring useful built-in functions like `len()`, `range()`, and `sum()`."
                }},
                {{
                    "t": "Modules",
                    "c": "Importing and using external libraries like `math` and `random`."
                }}
            ]
        }}
    ]
}}

Guidelines:
- Make each part comprehensive but concise (max 800 characters per part)
- Include practical examples and explanations
- Structure each part with clear headings and content
- Use markdown formatting within content strings
- Create 3-5 parts for a complete course

Here is the prompt: {prompt}

Remember: Respond with ONLY ```json [your json here] ``` and nothing else."""

    response = client.generate_content(prompta)
    return response.text

def makeQuestions(prompt):
    prompt = f"""
You are a generator that creates questions for a coding course.
You will be given the contents of a coding course, and your task is to generate questions that can be used to test the knowledge of the course.

CRITICAL: You MUST respond with ONLY valid JSON wrapped in ```json blocks. No other text before or after.

Create an array of question objects. Each question should be in this exact JSON format:
{{
    "q": "question text",
    "a1": "option 1", 
    "a2": "option 2",
    "a3": "option 3", 
    "a4": "option 4",
    "part": 0,
    "correct": "a1"
}}

Guidelines:
- Generate 1-2 questions per course part
- Make questions challenging but fair
- Ensure one answer is clearly correct
- Use the 0-based index for the "part" field
- Each question should be multiple choice with exactly 4 options
- The "correct" field must be one of: "a1", "a2", "a3", or "a4"

Here is the course content: {prompt}

Remember: Respond with ONLY ```json [your json array here] ``` and nothing else."""
    
    response = client.generate_content(prompt)
    return response.text

@app.route("/gquestion", methods=["POST"])
def generateQuestion():
    data = request.get_json()
    prompt = data.get("prompt", "")
    prompt = prompt.strip()
    print(prompt)
    if not prompt:
        return {"error": "No prompt provided"}, 400
    try:
        response = makeQuestions(prompt)
        try:
            response = response.split("```json")[1].split("```")[0]
        except IndexError:
            pass
        return {"response": response}, 200
    except Exception as e:
        return {"error": str(e)}, 500

def question(prompt):
    prompt = f"""
You are an AI assistant specialized in answering coding questions for beginners.

CRITICAL: You MUST respond with ONLY valid JSON wrapped in ```json blocks. No other text before or after.

Guidelines:
- If the question is not coding-related, politely decline in the answer field
- For coding questions, provide clear, beginner-friendly explanations
- If a language is specified, focus on that language; otherwise use Python or give general advice
- Include practical examples when helpful
- Keep answers informative but concise (max 1000 characters)

Response format:
{{
    "a": "your detailed answer here",
    "l": "programming language (python/javascript/general/etc)"
}}

Examples:
For "What is a variable?":
{{
    "a": "A variable is a container that stores data values. Think of it like a labeled box where you can put information and retrieve it later. In Python, you create variables like: name = 'John' or age = 25. You can then use these variables throughout your program.",
    "l": "python"
}}

For non-coding questions:
{{
    "a": "I'm sorry, but I specialize in coding questions. I'd be happy to help you with programming concepts, syntax, or development practices instead!",
    "l": "general"
}}

Question: {prompt}

Remember: Respond with ONLY ```json [your json here] ``` and nothing else."""
    response = client.generate_content(prompt)
    
    return response.text

@app.route("/gc", methods=["POST"])
def generateCourse():
    data = request.get_json()
    prompt = data.get("prompt", "")
    prompt = prompt.strip()
    print(prompt)
    if not prompt:
        return {"error": "No prompt provided"}, 400
    try:
        response = courseGen(prompt)
        try:
            response = response.split("```json")[1].split("```")[0]
        except IndexError:
            pass
        return {"response": response}, 200
    except Exception as e:
        print(e)
        return {"error": str(e)}, 500

@app.route("/qa", methods=["POST"])
def generateAnswer():
    data = request.get_json()
    prompt = data.get("prompt", "")
    prompt = prompt.strip()
    print(prompt)
    if not prompt:
        return {"error": "No prompt provided"}, 400
    try:
        response = question(prompt)
        try:
            response = response.split("```json")[1].split("```")[0]
        except IndexError:
            pass
        return {"response": response}, 200
    except Exception as e:
        return {"error": str(e)}, 500
    

@app.route("/", methods=["GET"])
def index():
    return {"message": "ur gay"}, 200

if __name__ == "__main__":
    app.run(debug=True)

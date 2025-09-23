import os
import pathlib
import mimetypes
import google.generativeai as genai
from flask import Flask, render_template, request, jsonify, session
from PIL import Image, ImageEnhance

genai.configure(api_key="AIzaSyCNEh6IzYWU3fyZIpSYzzjx-D3FA3BsKGw")

app = Flask(__name__)
app.secret_key = "gen_AI_Exchange"
app.config['UPLOAD_FOLDER'] = 'static/uploads'

def generate_content_from_image(image_file, text_details):
    model = genai.GenerativeModel("gemini-2.5-flash")
    prompt = f"""
    Based on the photo and details: {text_details}
    Generate output in the format:

    Title: <short product title>
    Description: <seo friendly short description (30-40 words max)>
    """
    response = model.generate_content([prompt, image_file])
    return response.text.strip().replace("*", "")


def opportunities(image_file):
    model = genai.GenerativeModel("gemini-2.5-flash")
    prompt = [
        """You are an AI assistant for an artisan. Based on the photo, suggest a few offline locations where I can sell this product and it will have huge demand.
        make sure you give me this point wise and not more than 3-4 points.
        Don't give any introduction, directly give points.
        
        """,
        image_file,
    ]
    response = model.generate_content(prompt)

    return response.text.replace("*", "").replace("\n", "<br><br>-")


def suggestion(image_file):
    model = genai.GenerativeModel("gemini-2.5-flash")
    prompt = [
        """You are an AI assistant for an artisan. Based on the photo, suggest ways to boost revenue (e.g., setting up a stall, creating an online portal, collaborations, etc.)
        Don't give multiple suggestions, make it in such a way, that its not to short (like a one liner) and not too big (like 8-9 lines).
        """,
        image_file,
    ]
    response = model.generate_content(prompt)
    # Replace line breaks with <br> for HTML
    return response.text.strip().replace("*", "").replace("\n", "<br>")


def price_range(image_file, details=""):
    model = genai.GenerativeModel("gemini-2.5-flash")
    prompt = [
        f"""You are an AI pricing assistant for handicraft products. Based on the photo and these optional details: "{details}", suggest a reasonable price range (INR) this item can be sold at in both local markets and boutique stores.

        Don't give any explanation. Just state it like:

        - Local Market Price Range: ₹X - ₹Y
        - Boutique/Online Price Range: ₹A - ₹B
        """,
        image_file,
    ]
    response = model.generate_content(prompt)
    return response.text.strip().replace("*", "").replace("\n", "<br>")

def marketing_copies(image_file, details=""):
    model = genai.GenerativeModel("gemini-2.5-flash")
    prompt = [
        f"""You are a social media marketing assistant for artisans.
        Based on the photo and these artisan/product details: "{details}",

        1. Create engaging marketing copies for Instagram, WhatsApp, and Facebook separately.
        2. Recommend trending hashtags and topics for these social media platforms.
        
        Format your answer as:

        Instagram Copy:
        <text>

        WhatsApp Copy:
        <text>

        Facebook Copy:
        <text>

        Hashtags/Trending Topics:
        <list hashtags/topics>

        Do not add any other explanation.
        """,
        image_file,
    ]
    response = model.generate_content(prompt)
    return response.text.strip().replace("*", "").replace("\n", "<br>")

def enhance_image(input_path):
    """
    Enhance the image brightness and contrast, and save a new enhanced copy.
    """
    image = Image.open(input_path)

    # Enhance brightness
    enhancer_brightness = ImageEnhance.Brightness(image)
    image_enhanced = enhancer_brightness.enhance(1.2)  # 1.2 times brighter

    # Enhance contrast
    enhancer_contrast = ImageEnhance.Contrast(image_enhanced)
    image_enhanced = enhancer_contrast.enhance(1.3)  # 1.3 times contrast

    # Save enhanced image
    enhanced_path = input_path.replace('.', '_enhanced.')
    image_enhanced.save(enhanced_path)

    return enhanced_path

def generate_artist_details_from_input(artist_name, artist_history, years_active):
    model = genai.GenerativeModel("gemini-2.5-flash")
    prompt = f"""
    Based on the following artist details:
    Artist Name: {artist_name}
    Artist History: {artist_history}
    Years Active: {years_active}

    Create a detailed biography of the artist including:
    - How the artist started in their craft.
    - Key milestones in their journey.
    - Influence on the craft and any signature styles.
    - Years spent working in this field.
    - Also make sure the story shouldn't be to big, it should be consise and should be complete in 100-120 words.
    """

    response = model.generate_content([prompt])
    return response.text.strip().replace('*','').replace('\n','<br><br>')

@app.route("/")
def index():
    return render_template("index.html")


@app.route("/upload", methods=["POST"])
def upload_file():
    photo = request.files["photo"]

    # Save to static/uploads
    upload_folder = "static/uploads"
    os.makedirs(upload_folder, exist_ok=True)
    photo_path = os.path.join(upload_folder, photo.filename)
    photo.save(photo_path)

    artist_name = request.form.get("artist_name", "")
    artist_history = request.form.get("artist_history", "")
    years_active = request.form.get("years_active", "")

    artist_details = generate_artist_details_from_input(artist_name, artist_history, years_active)

    # Enhance the image (if needed)
    enhanced_photo_path = enhance_image(photo_path)

    # Ensure the enhanced image is saved and get the correct path
    image_url = f"/static/uploads/{os.path.basename(enhanced_photo_path)}"

    mime_type = mimetypes.guess_type(photo_path)[0]
    image_file = {
        "mime_type": mime_type,
        "data": pathlib.Path(photo_path).read_bytes(),
    }

    description = None  # Generate your description here if needed
    details = None  # Generate your details here if needed
    
    session['product_description'] = description or "No description available"
    session['product_details'] = details or "No details available"

    # AI-generated content (make sure your logic is correctly implemented here)
    ai_generated_content = generate_content_from_image(image_file, details)
    opportunity_list = opportunities(image_file)
    suggest = suggestion(image_file)
    price = price_range(image_file, details)
    marketing = marketing_copies(image_file, details)

    # Parse AI response
    title, description = "Generated Title", "Generated Description"
    for line in ai_generated_content.splitlines():
        if line.lower().startswith("title:"):
            title = line.split(":", 1)[1].strip()
        elif line.lower().startswith("description:"):
            description = line.split(":", 1)[1].strip()

    # Prepare result for rendering
    result = {
        "title": title,
        "description": description,
        "opportunities": opportunity_list,
        "chatbot_suggestion": suggest,
        "price_range": price,
        "marketing_copies": marketing,
        "artist_details": artist_details,
    }

    return render_template("index.html", result=result, image=image_url)


@app.route("/chat", methods=["POST"])
def chat():
    if 'product_description' not in session:
        return {"answer": "Please upload a product and generate content first."}

    question = request.json.get("question", "")
    description = session.get('product_description')
    details = session.get('product_details')

  
    prompt = f"""
    You are an assistant answering buyer questions about this product:
    Description: {description}
    Details: {details}

    Answer this question conversationally:
    {question}
    """

    model = genai.GenerativeModel("gemini-2.5-flash")
    response = model.generate_content([prompt])

    answer = response.text.strip()
    return {"answer": answer}

if __name__ == "__main__":
    app.run(debug=True)

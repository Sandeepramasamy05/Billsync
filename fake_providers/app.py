from flask import Flask, render_template, request, redirect, url_for, session
import json
import os

app = Flask(__name__)
app.secret_key = 'billsync-fake-providers-secret'


def load_bills():
    with open(os.path.join(os.path.dirname(__file__), 'data', 'bills.json'), encoding='utf-8') as f:
        return json.load(f)


# ============================================================
# TNEB ROUTES
# ============================================================

@app.route('/tneb/')
def tneb_home():
    return redirect(url_for('tneb_login'))


@app.route('/tneb/login', methods=['GET', 'POST'])
def tneb_login():
    error = None
    if request.method == 'POST':
        consumer_no = request.form.get('consumer_no', '').strip()
        bills = load_bills()

        if consumer_no in bills['tneb']:
            session['tneb_consumer'] = consumer_no
            return redirect(url_for('tneb_bill'))
        error = 'Invalid consumer number or password'

    return render_template('tneb/login.html', error=error)


@app.route('/tneb/bill')
def tneb_bill():
    consumer_no = session.get('tneb_consumer')
    if not consumer_no:
        return redirect(url_for('tneb_login'))
    bills = load_bills()
    bill = bills['tneb'].get(consumer_no)
    if not bill:
        return redirect(url_for('tneb_login'))
    return render_template('tneb/bill.html', bill=bill)


@app.route('/tneb/logout')
def tneb_logout():
    session.pop('tneb_consumer', None)
    return redirect(url_for('tneb_login'))


# ============================================================
# TWAD ROUTES
# ============================================================

@app.route('/twad/')
def twad_home():
    return redirect(url_for('twad_login'))


@app.route('/twad/login', methods=['GET', 'POST'])
def twad_login():
    error = None
    if request.method == 'POST':
        consumer_no = request.form.get('consumer_no', '').strip()
        bills = load_bills()

        if consumer_no in bills['twad']:
            session['twad_consumer'] = consumer_no
            return redirect(url_for('twad_bill'))
        error = 'Invalid consumer number or password'

    return render_template('twad/login.html', error=error)


@app.route('/twad/bill')
def twad_bill():
    consumer_no = session.get('twad_consumer')
    if not consumer_no:
        return redirect(url_for('twad_login'))
    bills = load_bills()
    bill = bills['twad'].get(consumer_no)
    if not bill:
        return redirect(url_for('twad_login'))
    return render_template('twad/bill.html', bill=bill)


@app.route('/twad/logout')
def twad_logout():
    session.pop('twad_consumer', None)
    return redirect(url_for('twad_login'))


# ============================================================
# AIRTEL ROUTES
# ============================================================

@app.route('/airtel/')
def airtel_home():
    return redirect(url_for('airtel_login'))


@app.route('/airtel/login', methods=['GET', 'POST'])
def airtel_login():
    error = None
    if request.method == 'POST':
        account_no = request.form.get('account_no', '').strip()
        bills = load_bills()

        if account_no in bills['airtel']:
            session['airtel_account'] = account_no
            return redirect(url_for('airtel_bill'))
        error = 'Invalid account number or password'

    return render_template('airtel/login.html', error=error)


@app.route('/airtel/bill')
def airtel_bill():
    account_no = session.get('airtel_account')
    if not account_no:
        return redirect(url_for('airtel_login'))
    bills = load_bills()
    bill = bills['airtel'].get(account_no)
    if not bill:
        return redirect(url_for('airtel_login'))
    return render_template('airtel/bill.html', bill=bill)


@app.route('/airtel/logout')
def airtel_logout():
    session.pop('airtel_account', None)
    return redirect(url_for('airtel_login'))


# ============================================================
# LIC ROUTES
# ============================================================

@app.route('/lic/')
def lic_home():
    return redirect(url_for('lic_login'))


@app.route('/lic/login', methods=['GET', 'POST'])
def lic_login():
    error = None
    if request.method == 'POST':
        policy_no = request.form.get('policy_no', '').strip()
        bills = load_bills()

        if policy_no in bills['lic']:
            session['lic_policy'] = policy_no
            return redirect(url_for('lic_bill'))
        error = 'Invalid policy number or password'

    return render_template('lic/login.html', error=error)


@app.route('/lic/bill')
def lic_bill():
    policy_no = session.get('lic_policy')
    if not policy_no:
        return redirect(url_for('lic_login'))
    bills = load_bills()
    bill = bills['lic'].get(policy_no)
    if not bill:
        return redirect(url_for('lic_login'))
    return render_template('lic/bill.html', bill=bill)


@app.route('/lic/logout')
def lic_logout():
    session.pop('lic_policy', None)
    return redirect(url_for('lic_login'))


# ============================================================
# HOME
# ============================================================

@app.route('/')
def home():
    return '''
    <html>
    <head>
        <title>Fake Provider Portal</title>
        <style>
            body { font-family: Arial; max-width: 600px; margin: 50px auto; padding: 20px; }
            h1 { color: #333; }
            .providers { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 30px; }
            .card { border: 1px solid #ddd; border-radius: 8px; padding: 20px; text-align: center; }
            .card a { text-decoration: none; color: white; background: #007bff; padding: 10px 20px; border-radius: 5px; display: inline-block; margin-top: 10px; }
            .card h3 { margin: 0 0 10px; }
        </style>
    </head>
    <body>
        <h1>Fake Provider Portal</h1>
        <p>For BillSync demo and testing</p>
        <div class="providers">
            <div class="card">
                <h3>TNEB</h3>
                <p>Electricity Board</p>
                <a href="/tneb/login">Go to TNEB</a>
            </div>
            <div class="card">
                <h3>TWAD</h3>
                <p>Water Board</p>
                <a href="/twad/login">Go to TWAD</a>
            </div>
            <div class="card">
                <h3>Airtel</h3>
                <p>Broadband</p>
                <a href="/airtel/login">Go to Airtel</a>
            </div>
            <div class="card">
                <h3>LIC</h3>
                <p>Insurance</p>
                <a href="/lic/login">Go to LIC</a>
            </div>
        </div>
    </body>
    </html>
    '''


if __name__ == '__main__':
    app.run(port=8001, debug=True)

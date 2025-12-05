function PracticeOne() {
  return (
    <div>
      <div className="pricing">
        <article className="card basic">
          <h2>Basic</h2>
          <p className="price">$9/mo</p>
          <ul>
            <li>1 project</li>
            <li>Email support</li>
          </ul>
          <button>Choose</button>
        </article>

        <article className="card pro">
          <h2>Pro</h2>
          <p className="price">$29/mo</p>
          <ul>
            <li>10 projects</li>
            <li>Priority support</li>
          </ul>
          <button>Choose</button>
        </article>

        <article className="card enterprise">
          <h2>Enterprise</h2>
          <p className="price">$99/mo</p>
          <ul>
            <li>Unlimited projects</li>
            <li>Dedicated success manager</li>
          </ul>
          <button>Contact sales</button>
        </article>
      </div>
    </div>
  );
}

export default PracticeOne;

// A simple Particle class
let Particle = function (position) {
  this.acceleration = createVector(0, -0.05);
  this.velocity = createVector(random(-1, 1), random(-1, 0));
  this.position = position.copy();
  this.lifespan = 50;
};

Particle.prototype.run = function () {
  this.update();
  this.draw();
};

// Method to update position
Particle.prototype.update = function () {
  this.velocity.add(this.acceleration);
  this.position.add(this.velocity);
  this.lifespan -= 2;
};

// Method to display
Particle.prototype.draw = function () {
  stroke(255, 255, 40, this.lifespan);
  strokeWeight(2);
  fill(255, 50, 0, this.lifespan);
  ellipse(this.position.x, this.position.y, 20, 20);
};

// Is the particle still useful?
Particle.prototype.isDead = function () {
  return this.lifespan < 0;
};

let ParticleSystem = function (position) {
  this.origin = position.copy();
  this.particles = [];
};

ParticleSystem.prototype.addParticle = function () {
  for (let i = 0; i < 2; i++) {
    let vect = this.origin
      .copy()
      .add(createVector(random(-10, 10), random(-10, 10)));

    this.particles.push(new Particle(vect));
  }
};

ParticleSystem.prototype.run = function () {
  for (let i = this.particles.length - 1; i >= 0; i--) {
    let p = this.particles[i];
    p.run();
    if (p.isDead()) {
      this.particles.splice(i, 1);
    }
  }
};

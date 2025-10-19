(function () {
  var canvas = $("#canvas");

  if (!canvas[0].getContext) {
    $("#error").show();
    return false;
  }

  var width = canvas.width();
  var height = canvas.height();
  canvas.attr("width", width);
  canvas.attr("height", height);
  var opts = {
    seed: {
      x: width / 2 - 20,
      color: "rgb(190, 26, 37)",
      scale: 2,
    },
    branch: [
      [ 535, 680, 570, 250, 500, 200, 30, 100,
        [
          [ 540,500,455,417,340, 400, 13, 100,
            [[450, 435, 434, 430, 394, 395, 2, 40]],
          ],
          [ 550, 445, 600, 356, 680, 345, 12, 100,
            [[578, 400, 648, 409, 661, 426, 3, 80]],
          ],
          [539, 281, 537, 248, 534, 217, 3, 40],
          [ 546, 397, 413, 247, 328, 244, 9, 80,
            [
              [427, 286, 383, 253, 371, 205, 2, 40],
              [498, 345, 435, 315, 395, 330, 4, 60],
            ],
          ],
          [ 546, 357, 608, 252, 678, 221, 6, 100,
            [[590, 293, 646, 277, 648, 271, 2, 80]],
          ],
        ],
      ],
    ],
    bloom: {
      num: 700,
      width: 1080,
      height: 650,
    },
    footer: {
      width: 1200,
      height: 5,
      speed: 10,
    },
  };

  var tree = new Tree(canvas[0], width, height, opts);
  var seed = tree.seed;
  var foot = tree.footer;
  var hold = 1;

  canvas
    .click(function (e) {
      var offset = canvas.offset(),
        x,
        y;
      x = e.pageX - offset.left;
      y = e.pageY - offset.top;
      if (seed.hover(x, y)) {
        hold = 0;
        canvas.unbind("click");
        canvas.unbind("mousemove");
        canvas.removeClass("hand");
      }
    })
    .mousemove(function (e) {
      var offset = canvas.offset(),
        x,
        y;
      x = e.pageX - offset.left;
      y = e.pageY - offset.top;
      canvas.toggleClass("hand", seed.hover(x, y));
    });

  var seedAnimate = eval(
    Jscex.compile("async", function () {
      seed.draw();
      while (hold) {
        $await(Jscex.Async.sleep(10));
      }
      while (seed.canScale()) {
        seed.scale(0.95);
        $await(Jscex.Async.sleep(10));
      }
      while (seed.canMove()) {
        seed.move(0, 2);
        foot.draw();
        $await(Jscex.Async.sleep(10));
      }
    })
  );

  var growAnimate = eval(
    Jscex.compile("async", function () {
      do {
        tree.grow();
        $await(Jscex.Async.sleep(10));
      } while (tree.canGrow());
    })
  );

  var flowAnimate = eval(
    Jscex.compile("async", function () {
      do {
        tree.flower(2);
        $await(Jscex.Async.sleep(10));
      } while (tree.canFlower());
    })
  );

  var moveAnimate = eval(
    Jscex.compile("async", function () {
      tree.snapshot("p1", 240, 0, 610, 680);
      while (tree.move("p1", 500, 0)) {
        foot.draw();
        $await(Jscex.Async.sleep(10));
      }
      foot.draw();
      tree.snapshot("p2", 500, 0, 610, 680);

      canvas
        .parent()
        .css("background", "url(" + tree.toDataURL("image/png") + ")");
      canvas.css("background", "#ffe");
      $await(Jscex.Async.sleep(300));
      canvas.css("background", "none");
    })
  );

  var jumpAnimate = eval(
    Jscex.compile("async", function () {
      var ctx = tree.ctx;
      while (true) {
        tree.ctx.clearRect(0, 0, width, height);
        tree.jump();
        foot.draw();
        $await(Jscex.Async.sleep(25));
      }
    })
  );

  var textAnimate = eval(
    Jscex.compile("async", function () {
      // var together = new Date();
      // together.setFullYear(2024,10 , 18);
      // together.setHours(0);
      // together.setMinutes(0);
      // together.setSeconds(0);
      // together.setMilliseconds(0);

      $("#code").show().typewriter();
      $("#clock-box").fadeIn(500);
      while (true) {
        timeElapse(together);
        $await(Jscex.Async.sleep(1000));
      }
    })
  );

  var runAsync = eval(
    Jscex.compile("async", function () {
      $await(seedAnimate());
      $await(growAnimate());
      $await(flowAnimate());
      $await(moveAnimate());

      textAnimate().start();

      $await(jumpAnimate());
    })
  );

  runAsync().start();
})();

document.addEventListener("click", function() {
    var audio = document.getElementById("myAudio");
    audio.play();
});

// Student data
var students = [
    {
        name: "Cô Hồng Trang",
        info: "Cô giáo xinh đẹp và tận tâm với nghề. Cô luôn quan tâm đến học sinh và tạo ra môi trường học tập tích cực. Cô là nguồn cảm hứng cho tất cả chúng em!",
        icon: "👩‍🏫",
        avatar: "🌸"
    },
    {
        name: "Cô Ngân Giang", 
        info: "Cô giáo dịu dàng và kiên nhẫn. Cô luôn sẵn sàng giúp đỡ học sinh trong mọi tình huống. Phong cách giảng dạy của cô rất dễ hiểu và thú vị!",
        icon: "👩‍💼",
        avatar: "🌺"
    },
    {
        name: "Lan Nhi",
        info: "Bạn học xinh xắn và thông minh. Lan Nhi luôn tích cực trong học tập và sẵn sàng giúp đỡ bạn bè. Bạn có nụ cười rất tươi và tính cách hòa đồng!",
        icon: "👧",
        avatar: "🌻"
    },
    {
        name: "Ngọc Ánh",
        info: "Bạn học năng động và sáng tạo. Ngọc Ánh luôn mang đến những ý tưởng mới mẻ cho lớp học. Bạn có tài năng nghệ thuật và rất khéo tay!",
        icon: "👩",
        avatar: "🌷"
    }
];

// Falling labels functionality
var fallingLabels = [];
var labelInterval;
var currentStudentIndex = 0; // Track which student to show next

function createFallingLabel() {
    var label = document.createElement('div');
    label.className = 'falling-label';
    
    // Cycle through students in order instead of random
    var student = students[currentStudentIndex];
    currentStudentIndex = (currentStudentIndex + 1) % students.length; // Cycle back to 0 after last student
    
    label.innerHTML = '<span class="heart-icon">' + student.icon + '</span>' + 
                     '<div class="label-name">' + student.name + '</div>';
    label.dataset.studentIndex = students.indexOf(student);
    
    // Random horizontal position
    var x = Math.random() * (1100 - 80);
    label.style.left = x + 'px';
    label.style.top = '-100px';
    
    // Add click event
    label.addEventListener('click', function() {
        showStudentModal(parseInt(this.dataset.studentIndex));
    });
    
    document.getElementById('wrap').appendChild(label);
    fallingLabels.push(label);
    
    // Remove label after animation
    setTimeout(function() {
        if (label.parentNode) {
            label.parentNode.removeChild(label);
        }
        var index = fallingLabels.indexOf(label);
        if (index > -1) {
            fallingLabels.splice(index, 1);
        }
    }, 8000); // Match animation duration
}

function showStudentModal(studentIndex) {
    var modal = document.getElementById('studentModal');
    var studentName = document.getElementById('studentName');
    var studentInfo = document.getElementById('studentInfo');
    var studentImage = document.getElementById('studentImage');
    
    studentName.textContent = students[studentIndex].name;
    studentInfo.textContent = students[studentIndex].info;
    studentImage.textContent = students[studentIndex].avatar;
    studentImage.alt = students[studentIndex].name;
    
    modal.style.display = 'block';
}

function closeModal() {
    var modal = document.getElementById('studentModal');
    modal.style.display = 'none';
}

// Start falling labels after tree animation completes
setTimeout(function() {
    // Start creating falling labels every 2 seconds (faster)
    labelInterval = setInterval(createFallingLabel, 2000);
    
    // Create initial labels - show all 4 students immediately
    for (var i = 0; i < 4; i++) {
        setTimeout(createFallingLabel, i * 500); // 0.5 second apart
    }
}, 5000); // Start after 5 seconds

// Close modal when clicking X
document.querySelector('.close').addEventListener('click', closeModal);

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    var modal = document.getElementById('studentModal');
    if (event.target == modal) {
        closeModal();
    }
});
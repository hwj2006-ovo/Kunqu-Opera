// 页面加载完成执行开场动画
document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add('page-animate');

    // 展开收起功能
    const expandBtns = document.querySelectorAll('.expand-btn');
    expandBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const content = this.nextElementSibling;
            content.classList.toggle('show');
            this.textContent = content.classList.contains('show') ? '收起详情' : '展开详情';
        });
    });

    // 表单验证
    const messageForm = document.getElementById('messageForm');
    if(messageForm) {
        messageForm.addEventListener('submit', function(e) {
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            if(name === '' || phone === '') {
                alert('请填写姓名和手机号！');
                e.preventDefault();
            } else {
                alert('留言提交成功！感谢您对昆曲非遗的关注~');
            }
        });
    }

    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('.navbar');
        if(window.scrollY > 50) {
            nav.style.backgroundColor = 'rgba(26, 54, 54, 0.95) !important';
        } else {
            nav.style.backgroundColor = '#1a3636 !important';
        }
    });
});